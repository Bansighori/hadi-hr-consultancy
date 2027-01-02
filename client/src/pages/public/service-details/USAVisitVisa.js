
import React from "react";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./USAVisitVisa.css";

const USAVisitVisa = ({
  service,
  t = {},
  formData,
  handleChange,
  handlePhoneChange,
  phoneCountry,
  status,
  isSubmitting,
  handleSubmit
}) => {
  const usaService = {
    ...service,
    title: "USA Visit Visa"
  };

  const formText = {
    ...t,
    formKicker: "SEND AN ENQUIRY",
    formTitle: "Enquiry about USA visit visa",
    formDescription:
      "Share your details and our team will review your enquiry.",
    disclaimer:
      "Eligibility, documents, fees and availability must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and appointment availability are not guaranteed."
  };

  const assistance = [
    "Explain the visit-visa steps that apply to the enquiry.",
    "Help you organise the supporting papers you already have.",
    "Prepare you for the information the form usually asks for."
  ];

  const requirements = [
    "A passport that is valid for the period the authority usually expects.",
    "Photographs and forms in the format requested for that service.",
    "Evidence of the purpose of travel or employment, when the route needs it.",
    "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case."
  ];

  const process = [
    {
      title: "Contact the team.",
      description:
        "Tell us which service you are asking about and the country involved."
    },
    {
      title: "We review eligibility in principle.",
      description:
        "We say whether the route can be discussed. This is not an approval."
    },
    {
      title: "Submit the requested documents.",
      description:
        "Send copies of the papers we name for that case."
    },
    {
      title: "We assist with the agreed steps.",
      description:
        "The company helps prepare or lodge the application that was confirmed."
    },
    {
      title: "Wait for the decision.",
      description:
        "The authority or employer decides. Timing is not promised."
    }
  ];

  const faqs = [
    {
      question: "Do you guarantee a visa or a job?",
      answer:
        "No. A visa is decided by the relevant authority. A job is decided by the employer."
    },
    {
      question: "How long does it take?",
      answer:
        "Processing times are set by the authority or employer. HADI-AL-RUHYA MANAGEMENT CONSULTANCY does not publish a promised number of days."
    },
    {
      question: "Are the fees fixed on this page?",
      answer:
        "No. Fees, package items and availability are confirmed with the company before you proceed."
    },
    {
      question: "Can every applicant use every service?",
      answer:
        "No. Eligibility depends on the individual file and on the rules in force at the time."
    }
  ];

  return (
    <div className="usa-visit-page">
      <main className="usa-visit-main">
        <div className="usa-visit-container">

          <div className="usa-visit-layout">

            {/* LEFT CONTENT */}
            <section className="usa-visit-left">

              {/* INTRODUCTION */}
              <div className="usa-visit-intro">
                <span className="usa-visit-eyebrow">
                  VISIT VISAS
                </span>

                <h1 className="usa-visit-title">
                  USA Visit Visa
                </h1>

                <p className="usa-visit-description">
                  We guide applicants who are preparing a USA visit visa
                  file. An interview, if required, and the decision
                  belong to the US authorities. We do not guarantee a visa.
                </p>
              </div>

              {/* ASSISTANCE AND REQUIREMENTS */}
              <section className="usa-visit-content-card">

                <div className="usa-visit-section">
                  <h2>Assistance we can provide</h2>

                  <ul className="usa-visit-list">
                    {assistance.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="usa-visit-divider" />

                <div className="usa-visit-section">
                  <h2>General requirements</h2>

                  <ul className="usa-visit-list">
                    {requirements.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>

                  <div className="usa-visit-note">
                    The exact list depends on the authority, the employer
                    and the person's circumstances. Do not send original
                    documents until the company confirms what is needed.
                  </div>
                </div>

              </section>

              {/* APPLICATION PROCESS */}
              <section className="usa-visit-content-card usa-visit-process-card">

                <h2>Application process</h2>

                <div className="usa-visit-timeline">
                  {process.map((item, index) => (
                    <div
                      className="usa-visit-timeline-item"
                      key={index}
                    >
                      <div className="usa-visit-step-number">
                        {index + 1}
                      </div>

                      <div className="usa-visit-step-content">
                        <p>
                          <strong>{item.title}</strong>{" "}
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </section>

              {/* FAQ */}
              <section className="usa-visit-content-card usa-visit-faq-card">

                <h2>Frequently asked questions</h2>

                <div className="usa-visit-faq-list">
                  {faqs.map((item, index) => (
                    <div
                      className="usa-visit-faq-item"
                      key={index}
                    >
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>

              </section>

              {/* DISCLAIMER */}
              <p className="usa-visit-bottom-disclaimer">
                Eligibility, documents, fees and availability must be
                confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and
                employment are not guaranteed.
              </p>

            </section>

            {/* RIGHT ENQUIRY FORM */}
            <aside className="usa-visit-right">

              <div className="usa-visit-form-card">

                <ServiceEnquiryForm
                  t={formText}
                  service={usaService}
                  formData={formData}
                  handleChange={handleChange}
                  handlePhoneChange={handlePhoneChange}
                  phoneCountry={phoneCountry}
                  status={status}
                  isSubmitting={isSubmitting}
                  handleSubmit={handleSubmit}
                />

                {/* WHATSAPP CONTACT */}
                <div className="usa-visit-whatsapp">

                  <h3>WhatsApp enquiry</h3>

                  <div className="usa-visit-whatsapp-group">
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

                  <div className="usa-visit-whatsapp-group">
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
    </div>
  );
};

export default USAVisitVisa;
