import React from "react";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./JapanVisitVisa.css";

const JapanVisitVisa = ({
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
  const japanService = {
    ...service,
    title: "Japan Visit Visa",
    name: "Japan Visit Visa",
  };

  const japanFormText = {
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
    <main className="japan-visit-page">
      <div className="japan-visit-container">

        {/* LEFT CONTENT */}
        <div className="japan-visit-left">

          <div className="japan-visit-intro">
            <span className="japan-visit-eyebrow">VISIT VISAS</span>

            <h1>Japan Visit Visa</h1>

            <p>
              We support Japan visit visa applications by helping organise
              the request and the papers. Entry is decided by the Japanese
              authorities.
            </p>
          </div>

          {/* ASSISTANCE AND REQUIREMENTS */}
          <section className="japan-visit-content-card">

            <div className="japan-visit-section">
              <h2>Assistance we can provide</h2>

              <ul className="japan-visit-list">
                <li>
                  Confirm the purpose of the visit you want to describe.
                </li>
                <li>
                  Help gather the documents usually attached to that request.
                </li>
                <li>
                  Assist with the submission path the company confirms.
                </li>
              </ul>
            </div>

            <div className="japan-visit-divider" />

            <div className="japan-visit-section">
              <h2>General requirements</h2>

              <ul className="japan-visit-list">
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

              <div className="japan-visit-note">
                The exact list depends on the authority, the employer and
                the person’s circumstances. Do not send original documents
                until the company confirms what is needed.
              </div>
            </div>

          </section>

          {/* APPLICATION PROCESS */}
          <section className="japan-visit-process-card">
            <h2>Application process</h2>

            <div className="japan-visit-timeline">
              {processSteps.map((step, index) => (
                <div className="japan-visit-timeline-item" key={step.title}>
                  <div className="japan-visit-step-number">
                    {index + 1}
                  </div>

                  <div className="japan-visit-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="japan-visit-faq-card">
            <h2>Frequently asked questions</h2>

            <div className="japan-visit-faq-list">
              {faqs.map((faq) => (
                <div className="japan-visit-faq-item" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>

            <p className="japan-visit-bottom-disclaimer">
              Eligibility, documents, fees and availability must be
              confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and
              employment are not guaranteed.
            </p>
          </section>

        </div>

        {/* RIGHT ENQUIRY FORM */}
        <aside className="japan-visit-right">
          <div className="japan-visit-form-card">

            <ServiceEnquiryForm
              t={japanFormText}
              service={japanService}
              formData={formData}
              handleChange={handleChange}
              handlePhoneChange={handlePhoneChange}
              phoneCountry={phoneCountry}
              status={status}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />

            <div className="japan-visit-whatsapp">
              <h2>WhatsApp enquiry</h2>

              <div className="japan-visit-whatsapp-group">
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

              <div className="japan-visit-whatsapp-group">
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

export default JapanVisitVisa;