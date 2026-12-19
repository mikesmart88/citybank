
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useData } from "../../../hooks/UseData";
import Icon from "../../../Components/Icons/Icon";
import { useAlert } from "../../../contexts/AlertContext";
import { uploadimage } from "../../../services/AuthServices";
import { Url } from "../../../../env.config";

export default function PersonalDetails() {
  const { userdata } = useData();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const getInitials = (firstName, lastName) =>
    `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase();

  const fullName = [
    userdata?.first_name,
    userdata?.middleName,
    userdata?.last_name,
  ]
    .filter(Boolean)
    .join(" ");

  const avatarUrl = previewImage ||
    (userdata?.avatarUrl ? `${Url}${userdata.avatarUrl}` : null);

  useEffect(() => {
    return () => {
      if (previewImage?.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showAlert({
        type: "error",
        message: "Please select a valid image.",
      });
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showAlert({
        type: "error",
        message: "Image size must not exceed 5MB.",
      });
      event.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);
    setPreviewImage(preview);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      const data = await uploadimage(formData);

      showAlert({
        type: "success",
        message: data?.message || "Profile picture updated successfully.",
      });
    } catch (error) {
      setPreviewImage(null);

      showAlert({
        type: "error",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to upload your profile picture.",
      });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const personalDetails = [
    {
      label: "First name",
      value: userdata?.first_name,
      icon: "LuUser",
    },
    {
      label: "Middle name",
      value: userdata?.middleName,
      icon: "LuUser",
    },
    {
      label: "Last name",
      value: userdata?.last_name,
      icon: "LuUser",
    },
    {
      label: "Date of birth",
      value: userdata?.dateOfBirth,
      icon: "LuCalendarDays",
    },
  ];

  const contactDetails = [
    {
      label: "Email address",
      value: userdata?.email,
      icon: "LuMail",
    },
    {
      label: "Phone number",
      value: userdata?.phoneNumber,
      icon: "LuPhone",
    },
  ];

  const renderDetails = (items) => (
    <div className="city-profile-detail-grid">
      {items.map((item) => (
        <div className="city-profile-detail" key={item.label}>
          <div className="city-profile-detail-icon">
            <Icon name={item.icon} />
          </div>

          <div className="city-profile-detail-info">
            <small>{item.label}</small>
            <strong>{item.value || "Not provided"}</strong>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <main className="dashboard-main-content city-profile-page">
      <div className="city-profile-heading">
        <button
          type="button"
          className="city-profile-back"
          onClick={() => navigate(-1)}
        >
          <Icon name="LuArrowLeft" />
          Back
        </button>

        <div className="city-profile-heading-text">
          <span>YOUR ACCOUNT</span>
          <h1>Personal profile</h1>
          <p>
            View your personal information and manage your profile picture.
          </p>
        </div>
      </div>

      <section className="city-profile-hero">
        <div className="city-profile-hero-pattern" />

        <div className="city-profile-avatar-wrapper">
          <div className="city-profile-avatar">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Profile" />
            ) : (
              <span>
                {getInitials(userdata?.first_name, userdata?.last_name) || "CB"}
              </span>
            )}
          </div>

          <button
            type="button"
            className="city-profile-upload"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            aria-label="Change profile picture"
          >
            {uploading ? (
              <Icon name="LuLoaderCircle" />
            ) : (
              <Icon name="LuCamera" />
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
        </div>

        <div className="city-profile-hero-info">
          <span className="city-profile-label">CITY BANK CUSTOMER</span>
          <h2>{fullName || "Your profile"}</h2>
          <p>{userdata?.email || "Add your email address"}</p>
        </div>

        <div className="city-profile-photo-action">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Icon name="LuUpload" />
            {uploading ? "Uploading..." : "Update photo"}
          </button>
          <small>JPG, PNG or WEBP · Max 5MB</small>
        </div>
      </section>

      <div className="city-profile-sections">
        <section className="city-profile-section">
          <div className="city-profile-section-heading">
            <div>
              <span>01 / PERSONAL</span>
              <h3>Personal information</h3>
              <p>Your registered personal details.</p>
            </div>

            <div className="city-profile-section-icon">
              <Icon name="LuUserRound" />
            </div>
          </div>

          {renderDetails(personalDetails)}
        </section>

        <section className="city-profile-section">
          <div className="city-profile-section-heading">
            <div>
              <span>02 / CONTACT</span>
              <h3>Contact information</h3>
              <p>Your registered contact details.</p>
            </div>

            <div className="city-profile-section-icon">
              <Icon name="LuContactRound" />
            </div>
          </div>

          {renderDetails(contactDetails)}
        </section>
      </div>

      <div className="city-profile-footer">
        <Icon name="LuShieldCheck" />
        <p>
          Your personal information is protected and handled securely by City Bank.
        </p>
      </div>
    </main>
  );
}
