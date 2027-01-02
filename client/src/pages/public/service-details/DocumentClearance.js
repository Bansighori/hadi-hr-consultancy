import React from "react";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./DocumentClearance.css";

const DocumentClearance = ({
  service,
  t,
  formData,
  handleChange,
  handlePhoneChange,
  phoneCountry,
  status,
  isSubmitting,
  handleSubmit,
}) => {
  const documentService = {
    ...service,
    title: "Document Clearance",
    name: "Document Clearance",
  };

  const formText = {
    ...t,
    formKicker: "",
    formTitle: "Send an enquiry",
    formDescription: "",
  };

  const processSteps = [
    {
      title: "Contact the team",
      description:
        "Tell us which service you are asking about and the country involved.",
    },
    {
      title: "We review eligibility in principle",
      description:
        "We say whether the route can be discussed. This is not an approval.",
    },
    {
      title: "Submit the requested documents",
      description: "Send copies of the papers we name for that case.",
    },
    {
      title: "We assist with the agreed steps",
      description:
        "The company helps prepare or lodge the application that was confirmed.",
    },
    {
      title: "Wait for the decision",
      description:
        "The authority or the employer decides. Timing is not promised.",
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

  return (
    <main className="document-clearance-page">
      <div className="document-clearance-container">

        {/* LEFT CONTENT */}
        <div className="document-clearance-left">

          {/* INTRODUCTION */}
          <section className="document-clearance-intro">
            <span className="document-clearance-eyebrow">
              ADDITIONAL SERVICES
            </span>

            <h1>Document Clearance</h1>

            <p>
              Document clearance is help with papers required for a service
              HADI-AL-RUHYA MANAGEMENT CONSULTANCY has already confirmed. We do not clear
              documents that the issuing body will not accept.
            </p>
          </section>

          {/* ASSISTANCE AND REQUIREMENTS */}
          <section className="document-clearance-content-card">

            <div className="document-clearance-section">
              <h2>Assistance we can provide</h2>

              <ul className="document-clearance-list">
                <li>
                  Identify which document the confirmed service needs.
                </li>
                <li>
                  Explain where that document usually comes from.
                </li>
                <li>
                  Assist with the clearance steps the company has agreed.
                </li>
              </ul>
            </div>

            <div className="document-clearance-divider" />

            <div className="document-clearance-section">
              <h2>General requirements</h2>

              <ul className="document-clearance-list">
                <li>
                  A passport that is valid for the period the authority
                  usually expects.
                </li>
                <li>
                  Photographs and forms in the format requested for that
                  service.
                </li>
                <li>
                  Evidence of the purpose of travel or employment, when
                  the route needs it.
                </li>
                <li>
                  Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after
                  reviewing the case.
                </li>
              </ul>

              <div className="document-clearance-note">
                The exact list depends on the authority, the employer and
                the person’s circumstances. Do not send original documents
                until the company confirms what is needed.
              </div>
            </div>

          </section>

          {/* APPLICATION PROCESS */}
          <section className="document-clearance-process-card">
            <h2>Application process</h2>

            <div className="document-clearance-timeline">
              {processSteps.map((step, index) => (
                <div
                  className="document-clearance-timeline-item"
                  key={step.title}
                >
                  <div className="document-clearance-step-number">
                    {index + 1}
                  </div>

                  <div className="document-clearance-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="document-clearance-faq-card">
            <h2>Frequently asked questions</h2>

            <div className="document-clearance-faq-list">
              {faqs.map((faq) => (
                <div
                  className="document-clearance-faq-item"
                  key={faq.question}
                >
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>

            <p className="document-clearance-bottom-disclaimer">
              Eligibility, documents, fees and availability must be
              confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and
              employment are not guaranteed.
            </p>
          </section>

        </div>

        {/* RIGHT ENQUIRY FORM */}
        <aside className="document-clearance-right">
          <div className="document-clearance-form-card">

            <ServiceEnquiryForm
              t={formText}
              service={documentService}
              formData={formData}
              handleChange={handleChange}
              handlePhoneChange={handlePhoneChange}
              phoneCountry={phoneCountry}
              status={status}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />

            {/* WHATSAPP CONTACTS */}
            <div className="document-clearance-whatsapp">
              <h2>WhatsApp enquiry</h2>

              <div className="document-clearance-whatsapp-group">
                <h3>UAE</h3>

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

              <div className="document-clearance-whatsapp-group">
                <h3>INDIA</h3>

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
    </main>
  );
};

export default DocumentClearance;