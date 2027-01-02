import React from "react";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./WhitePassportAssistance.css";

const WhitePassportAssistance = (props) => {
  const {
    service,
    t,
    formData,
    handleChange,
    handlePhoneChange,
    phoneCountry,
    status,
    isSubmitting,
    handleSubmit,
  } = props;

  const assistance = [
    "Listen to the circumstances before suggesting a step.",
    "Say clearly if the matter cannot be taken forward.",
    "Help with papers only after eligibility is confirmed with the company.",
  ];

  const requirements = [
    "A passport that is valid for the period the authority usually expects.",
    "Photographs and forms in the format requested for that service.",
    "Evidence of the purpose of travel or employment, when the route needs it.",
    "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case.",
  ];

  const process = [
    {
      title: "Contact the team.",
      description:
        "Tell us which service you are asking about and the country involved.",
    },
    {
      title: "We review eligibility in principle.",
      description:
        "We say whether the route can be discussed. This is not an approval.",
    },
    {
      title: "Submit the requested documents.",
      description: "Send copies of the papers we name for that case.",
    },
    {
      title: "We assist with the agreed steps.",
      description:
        "The company helps prepare or lodge the application that was confirmed.",
    },
    {
      title: "Wait for the decision.",
      description:
        "The authority or employer decides. Timing is not promised.",
    },
  ];

  const faqs = [
    {
      question: "Do you guarantee a visa or a job?",
      answer:
        "No. A visa is decided by the relevant authority. A job is decided by the employer.",
    },
    {
      question: "How long does it take?",
      answer:
        "Processing times are set by the authority or employer. HADI-AL-RUHYA MANAGEMENT CONSULTANCY does not publish a promised number of days.",
    },
    {
      question: "Are the fees fixed on this page?",
      answer:
        "No. Fees, package items and availability are confirmed with the company before you proceed.",
    },
    {
      question: "Can every applicant use every service?",
      answer:
        "No. Eligibility depends on the individual file and on the rules in force at the time.",
    },
  ];

  const serviceData = {
    ...service,
    title: "White Passport Assistance",
  };

  return (
    <main className="white-passport-page">
      <div className="white-passport-container">
        <div className="white-passport-layout">

          {/* LEFT CONTENT */}
          <section className="white-passport-left">

            {/* INTRODUCTION */}
            <header className="white-passport-intro">
              <span className="white-passport-eyebrow">
                ADDITIONAL SERVICES
              </span>

              <h1 className="white-passport-title">
                White Passport Assistance
              </h1>

              <p className="white-passport-description">
                White passport assistance is a consultancy conversation first.
                Eligibility has to be confirmed before any application step.
                The issuing authority decides, and this page does not promise
                a passport.
              </p>
            </header>

            {/* ASSISTANCE + REQUIREMENTS CARD */}
            <div className="white-passport-content-card">

              <section className="white-passport-section">
                <h2>Assistance we can provide</h2>

                <ul className="white-passport-list">
                  {assistance.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>

              <div className="white-passport-divider" />

              <section className="white-passport-section">
                <h2>General requirements</h2>

                <ul className="white-passport-list">
                  {requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <div className="white-passport-note">
                  The exact list depends on the authority, the employer and
                  the person’s circumstances. Do not send original documents
                  until the company confirms what is needed.
                </div>
              </section>

            </div>

            {/* APPLICATION PROCESS CARD */}
            <section className="white-passport-process-card">
              <h2>Application process</h2>

              <div className="white-passport-timeline">
                {process.map((step, index) => (
                  <div
                    className="white-passport-timeline-item"
                    key={index}
                  >
                    <div className="white-passport-step-number">
                      {index + 1}
                    </div>

                    <div className="white-passport-step-content">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ CARD */}
            <section className="white-passport-faq-card">
              <h2>Frequently asked questions</h2>

              <div className="white-passport-faq-list">
                {faqs.map((faq, index) => (
                  <div className="white-passport-faq-item" key={index}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </div>

              <p className="white-passport-disclaimer">
                Eligibility, documents, fees and availability must be
                confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and
                employment are not guaranteed.
              </p>
            </section>

          </section>

          {/* RIGHT ENQUIRY FORM */}
          <aside className="white-passport-right">
            <div className="white-passport-form-card">

              <ServiceEnquiryForm
                service={serviceData}
                t={t}
                formData={formData}
                handleChange={handleChange}
                handlePhoneChange={handlePhoneChange}
                phoneCountry={phoneCountry}
                status={status}
                isSubmitting={isSubmitting}
                handleSubmit={handleSubmit}
              />

              {/* WHATSAPP */}
              <div className="white-passport-whatsapp">
                <h3>WhatsApp enquiry</h3>

                <div className="white-passport-whatsapp-group">
                  <span>UAE</span>

                  <a
                      href="https://wa.me/971581885067"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} />
                      <span>+971 58 188 5067</span>
                    </a>

                    <a
                      href="https://wa.me/971555817588"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} />
                      <span>+971 55 581 7588</span>
                    </a>
                </div>

                <div className="white-passport-whatsapp-group">
                  <span>INDIA</span>

                  <a
                      href="https://wa.me/918686608661"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} />
                      <span>+91 86866 08661</span>
                    </a>
                    <a
                      href="https://wa.me/918200426976"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={17} />
                      <span>+91 82004 26976</span>
                    </a>
                </div>

              </div>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
};

export default WhitePassportAssistance;