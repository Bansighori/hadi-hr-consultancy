import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./CanadaVisitVisa.css";

const CanadaVisitVisa = ({
  service,
  isArabic,
  t,
  formData,
  handleChange,
  handlePhoneChange,
  phoneCountry,
  status,
  isSubmitting,
  handleSubmit
}) => {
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

  const whatsappNumbers = [
    {
      country: "UAE",
      numbers: ["+971 58 188 5067", "+971 55 581 7588"]
    },
    {
      country: "INDIA",
      numbers: ["+91 86866 08661", "+91 82004 26976"]
    }
  ];

  return (
    <main
      className="canada-visit-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="canada-visit-container">

        {/* LEFT CONTENT */}
        <motion.section
          className="canada-visit-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="canada-visit-kicker">
            VISIT VISAS
          </span>

          <h1>Canada Visit Visa</h1>

          <p className="canada-visit-intro">
            We assist with preparing a Canada visit visa file.
            The result depends on the applicant’s documents
            and on the Canadian authorities. A visa is not
            guaranteed.
          </p>

          {/* ASSISTANCE */}
          <section className="canada-visit-section">
            <h2>Assistance we can provide</h2>

            <ul>
              <li>
                Discuss whether a visit application is the route
                you want.
              </li>

              <li>
                List the copies needed for the file we agree to
                prepare.
              </li>

              <li>
                Help complete the information the company asks
                you to provide.
              </li>
            </ul>
          </section>

          {/* GENERAL REQUIREMENTS */}
          <section className="canada-visit-section">
            <h2>General requirements</h2>

            <ul>
              <li>
                A passport that is valid for the period the
                authority usually expects.
              </li>

              <li>
                Photographs and forms in the format requested
                for that service.
              </li>

              <li>
                Evidence of the purpose of travel or employment,
                when the route needs it.
              </li>

              <li>
                Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for
                after reviewing the case.
              </li>
            </ul>

            <p className="canada-visit-note">
              The exact list depends on the authority, the
              employer and the person’s circumstances. Do not
              send original documents until the company confirms
              what is needed.
            </p>
          </section>

          {/* APPLICATION PROCESS */}
          <section className="canada-visit-section">
            <h2>Application process</h2>

            <ol className="canada-visit-process">
              <li>
                <strong>Contact the team.</strong> Tell us which
                service you are asking about and the country
                involved.
              </li>

              <li>
                <strong>We review eligibility in principle.</strong>{" "}
                We say whether the route can be discussed. This
                is not an approval.
              </li>

              <li>
                <strong>Submit the requested documents.</strong>{" "}
                Send copies of the papers we name for that case.
              </li>

              <li>
                <strong>We assist with the agreed steps.</strong>{" "}
                The company helps prepare or lodge the
                application that was confirmed.
              </li>

              <li>
                <strong>Wait for the decision.</strong> The
                authority or the employer decides. Timing is not
                promised.
              </li>
            </ol>
          </section>

          {/* FAQ */}
          <section className="canada-visit-faq">
            <h2>Frequently asked questions</h2>

            <div className="canada-visit-faq-list">
              {faqs.map((faq, index) => (
                <div
                  className="canada-visit-faq-item"
                  key={index}
                >
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* DISCLAIMER */}
          <p className="canada-visit-disclaimer">
            Eligibility, documents, fees and availability must
            be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval
            and employment are not guaranteed.
          </p>
        </motion.section>

        {/* RIGHT ENQUIRY FORM */}
        <motion.aside
          className="canada-visit-sidebar"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="canada-visit-form-card">

            <ServiceEnquiryForm
              t={t}
              service={{
                ...service,
                title: "Canada Visit Visa"
              }}
              formData={formData}
              handleChange={handleChange}
              handlePhoneChange={handlePhoneChange}
              phoneCountry={phoneCountry}
              status={status}
              isSubmitting={isSubmitting}
              handleSubmit={handleSubmit}
            />

            {/* WHATSAPP ENQUIRY */}
            <div className="canada-visit-whatsapp">
              <h2>WhatsApp enquiry</h2>

              {whatsappNumbers.map((group) => (
                <div
                  className="canada-whatsapp-group"
                  key={group.country}
                >
                  <h3>{group.country}</h3>

                  {group.numbers.map((number) => {
                    const cleanNumber = number.replace(/\D/g, "");

                    return (
                      <a
                        href={`https://wa.me/${cleanNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        key={number}
                        className="canada-whatsapp-link"
                      >
                        <MessageCircle size={17} />
                        <span>{number}</span>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>

          </div>
        </motion.aside>

      </div>
    </main>
  );
};

export default CanadaVisitVisa;