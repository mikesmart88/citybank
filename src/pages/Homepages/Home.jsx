import React, { useState } from "react";
import herovid from "../../assets/images/277094_medium.mp4";
import CustomButton from "../../Components/Buttons/CustomButtons";
import Icon from "../../Components/Icons/Icon";
import Customimage from "../../Components/Images/CustomImage";
import { useNavigate } from "react-router";

import person from "../../assets/images/ggm.png";

export default function Home() {

  const navigate = useNavigate()

  const hero_ach = [
    {
      title: "30+",
      des: "currencies to hold and send",
    },
    {
      title: "0%",
      des: "FX markup, mid-market rate",
    },
    {
      title: "1.8s",
      des: "average SEPA",
    },
    {
      title: "150+",
      des: "countries your card works in",
    },
  ];

  const whyus = [
    {
      title: "Secure & Regulated",
      des: "Licensed in the USA and build on strict complance to protect your funds and data",
    },
    {
      title: "Exchange",
      des: "Multi currencies exchange with complete exchange rates.",
    },
    {
      title: "Fast Transaction",
      des: "Experience lightning fast transaction, execute with no delays rejection",
    },
  ];


  const getcard = [
    {
      title: "Quick Setup",
      des: "create a vitual card with zero haste - Secure and ready to use."
    },
     {
      title: "Quick Setup",
      des: "create a vitual card with zero haste - Secure and ready to use."
    },
     {
      title: "Quick Setup",
      des: "create a vitual card with zero haste - Secure and ready to use."
    }
  ]

  const HeroSection = () => {
    return (
      <section className="hero-section">
        <div className="hero-text">
          <div>
            <h2>Your money should move as fast as you do.</h2>
            <p>
              One accound to move, hold and manage money across borders -
              without slowing your business down
            </p>
            <div className="hero-button-holder">
              <CustomButton style={{ background: "#022268", color: "#fff" }} onClick={() => navigate("/login/")}>
                Open an account
              </CustomButton>
              <CustomButton>Explore Citybank</CustomButton>
            </div>
          </div>

          <div className="hero-archivements">
            {hero_ach.map((arc, index) => (
              <span key={index} className="arch-summaries">
                <strong>{arc.title}</strong>
                <small>{arc.des}</small>
              </span>
            ))}
          </div>
        </div>
        <div className="home-vedio">
          <video src={herovid} controls loop autoPlay></video>
        </div>
      </section>
    );
  };

  const AccountCard = ({
    style,
    className,
    bgImage,
    title,
    description,
    buttonText,
  }) => {
    return (
      <div
        style={{
          backgroundImage: `url(${bgImage})`,
          ...style,
        }}
        className={className}
      >
        <h2>{title}</h2>
        <p>{description}</p>
        <CustomButton>{buttonText}</CustomButton>
      </div>
    );
  };

  const AccountSection = () => {
    return (
      <section className="account-explanation">
        <small>Account Hub</small>
        <h2>
          Built for the Region.
          <span>Trusted Worldwide</span>
        </h2>
        <p>Focused on reliability, regulation and real local support</p>

        <section className="account-card-section">
          <AccountCard
            className="account-card"
            title="Regulated & Licensed"
            description="Fully complaint under USA regulation, Your funds are secured - always."
            buttonText="Open account"
            bgImage="https://plus.unsplash.com/premium_photo-1779457705348-33c6fdc6ad57?q=80&w=882&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          />
          <AccountCard
            className="account-card"
            title="Local Support 24/7"
            description="Speak with real experts in your language, No bots. No delays."
            buttonText="Open account"
            bgImage="https://images.unsplash.com/photo-1753837738732-46691c8e923b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          />
          <AccountCard
            className="account-card"
            title="10,000+ Clients Saved"
            description="Real Banking, Partners, institutions - we grow together across, globally."
            buttonText="Open account"
            bgImage="https://media.istockphoto.com/id/2170023497/photo/black-silk-satin-luxury-background-abstract-wave-pattern-moire-hill-halloween-black-friday.webp?a=1&b=1&s=612x612&w=0&k=20&c=Bx7rx2fJzXRnL0V4VTZAWVzXez-Ov-8Tkr8whRxaq5Q="
          />
        </section>
      </section>
    );
  };

  const PaymentOverviewCard = ({
    className,
    style,
    iconName,
    title,
    description,
    imgsrc,
  }) => {
    return (
      <div style={style} className={className}>
        <div className="payment-text">
          <span>
            <Icon name={iconName} />
          </span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <video src={imgsrc} autoPlay loop></video>
      </div>
    );
  };

  const PaymentOverview = () => {
    return (
      <section className=" account-explanation payment-section">
        <div className="payment-head">
          <small>payment Overview</small>
        </div>
        <h2>Access Multiple payments and bills</h2>

        <section className="payment-card-holder">
          <PaymentOverviewCard
            className="payment-overview-card"
            iconName="LuFileDigit"
            title="Inviocing"
            description="Send professional invoices and accelerate your global payments from your clients."
            imgsrc="https://www.pexels.com/download/video/38493702/"
          />

          <PaymentOverviewCard
            className="payment-overview-card"
            iconName="IoCalendarOutline"
            title="Expense Management"
            description="Track your expenses to better understand your spending habits."
            imgsrc="https://www.pexels.com/download/video/4393592/"
          />

          <PaymentOverviewCard
            className="payment-overview-card"
            iconName="MdOutlineMoneyOff"
            title="Bills"
            description="Pay the important bills before they are due."
            imgsrc="https://www.pexels.com/download/video/6700027/"
          />
        </section>
      </section>
    );
  };

  const Whychoseus = () => {
    return (
      <section className="why-us account-explanation">
        <small>Why Choose us</small>
        <h2>Performance You Can Rely On</h2>
        <section className="illusion-section">
          <div className="fixed-images">
            <Customimage source={person} />
          </div>
          <div className="why-us-card-section">
            {whyus.map((why, index) => (
              <div key={index} className="whyus-card">
                <span>{index + 1}</span>
                <h3>{why.title}</h3>
                <p>{why.des}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    );
  };

  const CardSection = () => {
    return (
      <section className="outer-card-section">
        <section className="inner-card-section account-explanation payment-section">
            <div className="payment-head">
          <small>Our Vitual Card</small>
        </div>
        <h2>Bank Smarter. <span>
            Grow Faster
            </span></h2>
            <div className="card-btn"> 
              <p>
                Make international payments with a virtual debit card that just works.
            </p>
            <CustomButton>
              Get Vitual card
            </CustomButton>
            </div>
            <section className="benefit-section">
              {getcard.map((get, index) => (
                <div key={index} className="card-getcards">
                 <Customimage source="https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyM2I0OGQ4NjY0ODE5MWFmZGIxMDcxNWUwZmNlOTg6ZmlsZV8wMDAwMDAwMDc3OTA4MWY0YTVmMjQ5NTI0ZDNhNjllYSIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA0IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiI0MDU0MTFhZGY3ZDJlMGY2OGViMTdjZGYzNTk4NjI5NjNjMmZhMDY2OTlkNWQxMzM1YzdhMGQxNjQyYjk1ODBkIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=" />
                  <h3>{get.title}</h3>
                  <p>{get.des}</p>
                </div>
              ))}
            </section>

        </section>
      </section>
    );
  };


  
const cityReviews = [
  {
    id: 1,
    name: "Michael Anderson",
    occupation: "Business Consultant",
    initials: "MA",
    rating: 5,
    review:
      "City Bank has completely changed how I manage my finances. The experience is seamless, secure, and incredibly convenient.",
  },
  {
    id: 2,
    name: "Sophia Williams",
    occupation: "Financial Analyst",
    initials: "SW",
    rating: 5,
    review:
      "I love how simple and transparent everything feels. Managing multiple transactions has never been this effortless.",
  },
  {
    id: 3,
    name: "James Thompson",
    occupation: "Entrepreneur",
    initials: "JT",
    rating: 5,
    review:
      "A modern banking experience that actually understands what customers need. The interface and services are excellent.",
  },
  {
    id: 4,
    name: "Olivia Martinez",
    occupation: "Marketing Director",
    initials: "OM",
    rating: 5,
    review:
      "From everyday payments to managing my savings, City Bank makes everything feel smooth and stress-free.",
  },
];

const CityReviews = () => {
  return (
    <section className="city-reviews">
      <div className="reviews-header">
        <span className="reviews-tag">CUSTOMER STORIES</span>
        <h2>
          Banking that earns
          <br />
          <span>your trust.</span>
        </h2>
        <p>
          Real experiences from people who choose a smarter,
          simpler way to bank.
        </p>
      </div>

      <div className="reviews-grid">
        {cityReviews.map((review) => (
          <div className="review-card" key={review.id}>
            <div className="review-stars">
              {"★".repeat(review.rating)}
            </div>

            <p className="review-text">
              "{review.review}"
            </p>

            <div className="review-user">
              <div className="review-avatar">
                {review.initials}
              </div>

              <div className="review-user-info">
                <h4>{review.name}</h4>
                <span>{review.occupation}</span>
              </div>

              <div className="review-verified">✓</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const faqData = [
  {
    category: "GENERAL",
    question: "What is City Bank?",
    answer:
      "City Bank is a modern banking platform designed to make managing your finances simpler, smarter and more convenient through secure digital banking services.",
  },
  {
    category: "ACCOUNT",
    question: "How do I open a City Bank account?",
    answer:
      "You can get started by visiting our registration page, providing the required information and completing the account verification process.",
  },
  {
    category: "ACCOUNT",
    question: "Can I manage multiple currencies?",
    answer:
      "City Bank is designed with multi-currency banking in mind, helping customers manage different currencies from one convenient platform. Available currencies and features depend on your account.",
  },
  {
    category: "SECURITY",
    question: "How secure is my money and personal information?",
    answer:
      "City Bank is designed with security and privacy as priorities. We use security-focused systems and safeguards to help protect customer information and banking activities.",
  },
  {
    category: "CARDS",
    question: "Can I request a City Bank payment card?",
    answer:
      "Card availability, eligibility and application options depend on the card services currently offered by City Bank.",
  },
  {
    category: "TRANSACTIONS",
    question: "How long do transactions take?",
    answer:
      "Transaction processing times depend on the payment method, destination and financial institutions involved.",
  },
  {
    category: "SUPPORT",
    question: "What should I do if I have a problem?",
    answer:
      "You can reach our support team through the available contact channels for assistance with your account, transactions and other banking questions.",
  },
  {
    category: "ACCOUNT",
    question: "Can I update my personal information?",
    answer:
      "You can manage eligible personal details through your account settings. Some changes may require additional verification.",
  },
];

const CityFAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="city-faq">
      <div className="faq-container">

        <div className="faq-heading">
          <span className="faq-tag">HELP & SUPPORT</span>
          <h2>
            Questions?
            <br />
            <span>We've got answers.</span>
          </h2>
          <p>
            Everything you need to know about banking
            with City Bank. Can't find your answer?
            Our team is here to help.
          </p>

          <a href="/contact" className="faq-contact">
            Contact our team <span>↗</span>
          </a>
        </div>

        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              className={`faq-item ${
                active === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
              >
                <div>
                  <span className="faq-category">
                    {faq.category}
                  </span>
                  <h3>{faq.question}</h3>
                </div>

                <span className="faq-icon">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`faq-answer ${
                  active === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


  return (
    <>
      <main className="home-main">
        <HeroSection />
        <AccountSection />
        <PaymentOverview />
        <Whychoseus />
        <CardSection />
        <CityReviews />
        <CityFAQ />
      </main>
    </>
  );
}
