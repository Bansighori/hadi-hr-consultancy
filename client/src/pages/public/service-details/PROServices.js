import React from "react";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./PROServices.css";

const PROServices = ({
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
  const proService = {
    ...service,
    title: "PRO Services",
    name: "PRO Services",
  };

  const proFormText = {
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
      description:
        "Send copies of the papers we name for that case.",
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
    <main className="pro-services-page">
      <div className="pro-services-container">

        {/* LEFT CONTENT */}
        <div className="pro-services-left">

          {/* INTRODUCTION */}
          <div className="pro-services-intro">
            <span className="pro-services-eyebrow">
              ADDITIONAL SERVICES
            </span>

            <h1>PRO Services</h1>

            <p>
              PRO support covers agreed follow-up with UAE government or
              company procedures. The scope is confirmed in advance. We
              cannot complete a procedure the authority will not accept.
            </p>
          </div>

          {/* ASSISTANCE AND REQUIREMENTS */}
          <section className="pro-services-content-card">

            <div className="pro-services-section">
              <h2>Assistance we can provide</h2>

              <ul className="pro-services-list">
                <li>
                  Agree which procedure you want followed up.
                </li>
                <li>
                  Tell you which papers or presence that procedure
                  usually needs.
                </li>
                <li>
                  Carry out the follow-up that was confirmed.
                </li>
              </ul>
            </div>

            <div className="pro-services-divider" />

            <div className="pro-services-section">
              <h2>General requirements</h2>

              <ul className="pro-services-list">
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

              <div className="pro-services-note">
                The exact list depends on the authority, the employer and
                the person’s circumstances. Do not send original documents
                until the company confirms what is needed.
              </div>
            </div>

          </section>

          {/* APPLICATION PROCESS */}
          <section className="pro-services-process-card">
            <h2>Application process</h2>

            <div className="pro-services-timeline">
              {processSteps.map((step, index) => (
                <div
                  className="pro-services-timeline-item"
                  key={step.title}
                >
                  <div className="pro-services-step-number">
                    {index + 1}
                  </div>

                  <div className="pro-services-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="pro-services-faq-card">
            <h2>Frequently asked questions</h2>

            <div className="pro-services-faq-list">
              {faqs.map((faq) => (
                <div
                  className="pro-services-faq-item"
                  key={faq.question}
                >
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>

            <p className="pro-services-bottom-disclaimer">
              Eligibility, documents, fees and availability must be
              confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and
              employment are not guaranteed.
            </p>
          </section>

        </div>

        {/* RIGHT ENQUIRY FORM */}
        <aside className="pro-services-right">
          <div className="pro-services-form-card">

            <ServiceEnquiryForm
              t={proFormText}
              service={proService}
              formData={formData}
              handleChange={handleChange}
              handlePhoneChange={handlePhoneChange}
              phoneCountry={phoneCountry}
              status={status}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />

            {/* WHATSAPP CONTACTS */}
            <div className="pro-services-whatsapp">
              <h2>WhatsApp enquiry</h2>

              <div className="pro-services-whatsapp-group">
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

              <div className="pro-services-whatsapp-group">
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

export default PROServices;