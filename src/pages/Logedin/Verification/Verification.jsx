
import { useState } from "react";
import { useNavigate } from "react-router";
import { useData } from "../../../hooks/UseData";
import Icon from "../../../Components/Icons/Icon";
import { coptions } from "../../../../env.config";
import { submitKYC } from "../../../services/VerifyServices";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";

const KYCVerification = () => {
  const { userdata } = useData();
  const { showAlert } = useAlert();
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1: Address information
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [poa, setPoa] = useState("");
  // const [poaDoc, setPoaDoc] = useState(null);

  // Step 2: Place of origin
  const [country, setCountry] = useState(userdata?.country || "");
  const [cob, setCob] = useState("");
  const [nationality, setNationality] = useState("");

  // Step 3: Identity documents
  const [docFront, setDocFront] = useState(null);
  const [docBack, setDocBack] = useState(null);

  const isVerified = userdata?.isVerifiedCompleted == 5;

  const step1Valid = Boolean(
    dob && address.trim() && state.trim() &&
    city.trim() && zipCode.trim()
  );

  const step2Valid = Boolean(
    country.trim() && cob.trim() && nationality.trim()
  );

  const step3Valid = Boolean(docFront && docBack);

  const progress = (step / 3) * 100;

  const addressProof = [
    "Utility bill",
    "Tax statement/report",
    "Rental/lease agreement",
    "Bank statement",
  ];

  const handleNext = (event) => {
    event.preventDefault();

    if (step === 1 && !step1Valid) {
      showAlert({
        type: "warning",
        message: "Please complete all address information and upload your proof of address.",
      });
      return;
    }

    if (step === 2 && !step2Valid) {
      showAlert({
        type: "warning",
        message: "Please complete your place of origin information.",
      });
      return;
    }

    setStep((previous) => Math.min(previous + 1, 3));
  };

  const handleBack = () => {
    setStep((previous) => Math.max(previous - 1, 1));
  };

  const handleFileChange = (event, setter) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    if (!allowedTypes.includes(file.type)) {
      showAlert({
        type: "error",
        message: "Please upload a JPG, PNG, WEBP or PDF document.",
      });
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showAlert({
        type: "error",
        message: "Your document must not exceed 5MB.",
      });
      event.target.value = "";
      return;
    }

    setter(file);
  };

  const handleAccountVerification = async (event) => {
    event.preventDefault();

    if (!step1Valid || !step2Valid || !step3Valid) {
      showAlert({
        type: "warning",
        message: "Please complete all verification steps before submitting.",
      });
      return;
    }

    const formData = new FormData();

    formData.append("dateOfBirth", dob);
    formData.append("address1", address);
    formData.append("state", state);
    formData.append("city", city);
    formData.append("zipCode", zipCode);
    // formData.append("documentType", poa);
    // formData.append("ProofOfAddressDoc", poaDoc);
    formData.append("countryOfBirth", country);
    formData.append("cityOfBirth", cob);
    formData.append("nationality", nationality);
    formData.append("nidImagefront", docFront);
    formData.append("nidImageback", docBack);

    showLoader();

    try {
      const data = await submitKYC(formData);

      if (data?.success) {
        setSubmitted(true);

        showAlert({
          type: "success",
          message:
            typeof data.success === "string"
              ? data.success
              : "Your verification documents have been submitted successfully.",
        });
      } else {
        showAlert({
          type: "error",
          message:
            data?.error ||
            data?.message ||
            "Unable to submit your verification. Please try again.",
        });
      }
    } catch (error) {
      showAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "An error occurred during verification.",
      });
    } finally {
      hideLoader();
    }
  };

  const FileUpload = ({ title, description, file, setter, name }) => (
    <label className={`kyc-upload-box ${file ? "has-file" : ""}`}>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,application/pdf"
        onChange={(event) => handleFileChange(event, setter)}
      />

      <span className="kyc-upload-icon">
        <Icon name={file ? "LuFileCheck" : "LuCloudUpload"} />
      </span>

      <span className="kyc-upload-content">
        <strong>{file ? file.name : title}</strong>
        <small>{file ? "Document selected" : description}</small>
      </span>

      <span className="kyc-upload-action">
        {file ? "Change" : "Browse"}
      </span>
    </label>
  );

  if (isVerified || submitted) {
    return (
      <main className="dashboard-main-content city-kyc-page">
        <div className="kyc-completion-card">
          <div className="kyc-completion-icon">
            <Icon name="LuShieldCheck" />
          </div>

          <span className="kyc-eyebrow">CITY BANK VERIFICATION</span>

          <h1>
            {isVerified
              ? "Your identity is verified"
              : "Verification submitted"}
          </h1>

          <p>
            {isVerified
              ? "Your City Bank account has completed identity verification."
              : "Your documents have been submitted successfully. Your verification will be processed using the existing verification service."}
          </p>

          <button type="button" onClick={() => navigate("/dashboard/")}>
            Return to dashboard
            <Icon name="LuArrowRight" />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-main-content city-kyc-page">
      <div className="kyc-heading">
        <button
          type="button"
          className="kyc-back-button"
          onClick={() => navigate(-1)}
        >
          <Icon name="LuArrowLeft" />
          Back
        </button>

        <span className="kyc-eyebrow">CITY BANK / IDENTITY</span>
        <h1>Verification centre</h1>
        <p>
          Complete your identity verification to access your full
          banking experience.
        </p>
      </div>

      <section className="kyc-overview">
        <div className="kyc-overview-main">
          <div className="kyc-overview-icon">
            <Icon name="LuShieldCheck" />
          </div>

          <div>
            <span>IDENTITY VERIFICATION</span>
            <h2>Complete your KYC</h2>
            <p>
              We need a few details and documents to verify your identity.
            </p>
          </div>
        </div>

        <div className="kyc-overview-status">
          <span />
          Not completed
        </div>
      </section>

      <div className="kyc-workspace">
        <aside className="kyc-sidebar">
          <div className="kyc-progress-heading">
            <span>YOUR PROGRESS</span>
            <strong>Step {step} of 3</strong>
          </div>

          <div className="kyc-progress-track">
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="kyc-step-list">
            {[
              {
                number: 1,
                title: "Address information",
                description: "Your residence and proof of address",
                icon: "LuMapPin",
              },
              {
                number: 2,
                title: "Place of origin",
                description: "Your birth and nationality details",
                icon: "LuGlobe",
              },
              {
                number: 3,
                title: "Identity documents",
                description: "Your government-issued identification",
                icon: "LuContact",
              },
            ].map((item) => (
              <div
                key={item.number}
                className={`kyc-step-item ${
                  step === item.number ? "active" : ""
                } ${step > item.number ? "completed" : ""}`}
              >
                <div className="kyc-step-icon">
                  {step > item.number ? (
                    <Icon name="LuCheck" />
                  ) : (
                    <Icon name={item.icon} />
                  )}
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="kyc-sidebar-note">
            <Icon name="LuLockKeyhole" />
            <p>
              Your personal documents are submitted securely for identity
              verification.
            </p>
          </div>
        </aside>

        <section className="kyc-form-panel">
          <div className="kyc-form-heading">
            <span>STEP 0{step} / 03</span>

            {step === 1 && (
              <>
                <h2>Where do you live?</h2>
                <p>Provide your current residential address.</p>
              </>
            )}

            {step === 2 && (
              <>
                <h2>Tell us your origin</h2>
                <p>Provide your country and place of birth.</p>
              </>
            )}

            {step === 3 && (
              <>
                <h2>Verify your identity</h2>
                <p>Upload clear images of your identity document.</p>
              </>
            )}
          </div>

          {step === 1 && (
            <form onSubmit={handleNext}>
              <div className="kyc-fields-grid">
                <div className="kyc-field full">
                  <label>Date of birth</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                  />
                </div>

                <div className="kyc-field full">
                  <label>Country of residence</label>
                  <input
                    value={userdata?.country || ""}
                    disabled
                    readOnly
                  />
                </div>

                <div className="kyc-field full">
                  <label>Home address</label>
                  <input
                    type="text"
                    placeholder="Enter your street address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="kyc-field">
                  <label>State</label>
                  <input
                    type="text"
                    placeholder="Enter state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                </div>

                <div className="kyc-field">
                  <label>City</label>
                  <input
                    type="text"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>

                <div className="kyc-field full">
                  <label>Postal code</label>
                  <input
                    type="text"
                    placeholder="Enter postal code"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    required
                  />
                </div>

                {/* <div className="kyc-field full">
                  <label>Proof of address type</label>
                  <select
                    value={poa}
                    onChange={(e) => setPoa(e.target.value)}
                    required
                  >
                    <option value="">Select document type</option>
                    {addressProof.map((item) => (
                      <option value={item} key={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="kyc-field full">
                  <label>Proof of address document</label>
                  <FileUpload
                    title="Upload proof of address"
                    description="JPG, PNG, WEBP or PDF · Maximum 5MB"
                    file={poaDoc}
                    setter={setPoaDoc}
                  />
                </div> */}
              </div>

              <div className="kyc-form-actions">
                <button type="submit" className="kyc-primary-button">
                  Continue
                  <Icon name="LuArrowRight" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext}>
              <div className="kyc-fields-grid">
                <div className="kyc-field full">
                  <label>Country of birth</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  >
                    <option value="">Select country of birth</option>
                    {coptions.map((item) => (
                      <option value={item.value} key={item.value}>
                        {item.display}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="kyc-field full">
                  <label>City of birth</label>
                  <input
                    type="text"
                    placeholder="Enter your city of birth"
                    value={cob}
                    onChange={(e) => setCob(e.target.value)}
                    required
                  />
                </div>

                <div className="kyc-field full">
                  <label>Nationality</label>
                  <select
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    required
                  >
                    <option value="">Select your nationality</option>
                    {coptions.map((item) => (
                      <option value={item.value} key={item.value}>
                        {item.display}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="kyc-form-actions split">
                <button
                  type="button"
                  className="kyc-secondary-button"
                  onClick={handleBack}
                >
                  <Icon name="LuArrowLeft" />
                  Back
                </button>

                <button type="submit" className="kyc-primary-button">
                  Continue
                  <Icon name="LuArrowRight" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleAccountVerification}>
              <div className="kyc-document-notice">
                <Icon name="LuInfo" />
                <div>
                  <strong>Accepted identity documents</strong>
                  <p>
                    International passport, national identity card or
                    driver's licence.
                  </p>
                </div>
              </div>

              <div className="kyc-document-fields">
                <div>
                  <label>Front of identity document</label>
                  <FileUpload
                    title="Upload front image"
                    description="Upload the front of your ID"
                    file={docFront}
                    setter={setDocFront}
                  />
                </div>

                <div>
                  <label>Back of identity document</label>
                  <FileUpload
                    title="Upload back image"
                    description="Upload the back of your ID"
                    file={docBack}
                    setter={setDocBack}
                  />
                </div>
              </div>

              <div className="kyc-expiry-notice">
                <Icon name="LuAlertCircle" />
                <p>
                  Make sure your identity document is valid and has more
                  than two months remaining before expiration.
                </p>
              </div>

              <div className="kyc-form-actions split">
                <button
                  type="button"
                  className="kyc-secondary-button"
                  onClick={handleBack}
                >
                  <Icon name="LuArrowLeft" />
                  Back
                </button>

                <button
                  type="submit"
                  className="kyc-primary-button"
                  disabled={!step3Valid}
                >
                  Submit verification
                  <Icon name="LuShieldCheck" />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default KYCVerification;
