
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./EuropeVisitVisa.css";

const EuropeVisitVisa = ({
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
  const content = isArabic
    ? {
        eyebrow: "تأشيرات الزيارة",
        title: "تأشيرة زيارة أوروبا / شنغن",
        description:
          "نساعد في تجهيز ملف تأشيرة زيارة أوروبا أو شنغن. وتقرر قنصلية الدولة التي يتم التقديم من خلالها النتيجة النهائية. لا يوجد ضمان للحصول على موعد أو موافقة.",

        assistance: "المساعدة التي نقدمها",
        assistanceItems: [
          "تحديد وجهة شنغن التي يرغب المتقدم في زيارتها.",
          "المساعدة في تجهيز المستندات المطلوبة عادة.",
          "مراجعة المعلومات قبل حضور الموعد عند توفره."
        ],

        requirements: "المتطلبات العامة",
        requirementItems: [
          "جواز سفر صالح للمدة التي تتطلبها الجهة المختصة.",
          "الصور والنماذج بالتنسيق المطلوب.",
          "إثبات الغرض من السفر أو العمل عند الحاجة.",
          "أي مستندات إضافية تطلبها الشركة بعد مراجعة الحالة."
        ],

        note:
          "تعتمد القائمة النهائية على الجهة المختصة وظروف مقدم الطلب. لا ترسل المستندات الأصلية قبل تأكيد الشركة.",

        process: "إجراءات التقديم",
        steps: [
          {
            title: "التواصل مع الفريق",
            description: "أخبرنا بالخدمة والدولة المطلوبة."
          },
          {
            title: "مراجعة الأهلية",
            description: "نراجع إمكانية مناقشة الطلب. وهذا لا يعني الموافقة."
          },
          {
            title: "إرسال المستندات المطلوبة",
            description: "أرسل نسخ المستندات المطلوبة للحالة."
          },
          {
            title: "المساعدة في الخطوات المتفق عليها",
            description: "تساعد الشركة في تجهيز المستندات والخطوات المتفق عليها."
          },
          {
            title: "انتظار القرار",
            description: "تتخذ القنصلية أو الجهة المختصة القرار النهائي."
          }
        ],

        faq: "الأسئلة الشائعة",
        questions: [
          {
            question: "هل تضمنون الحصول على تأشيرة أو وظيفة؟",
            answer:
              "لا. تقرر الجهة المختصة منح التأشيرة، ويقرر صاحب العمل التوظيف."
          },
          {
            question: "كم تستغرق المعاملة؟",
            answer:
              "تحدد الجهة المختصة مدة المعالجة ولا نضمن مدة محددة."
          },
          {
            question: "هل الرسوم ثابتة؟",
            answer:
              "يتم تأكيد الرسوم والخدمات والتوفر مع الشركة قبل المتابعة."
          },
          {
            question: "هل يمكن لجميع المتقدمين استخدام الخدمة؟",
            answer:
              "لا. تعتمد الأهلية على ملف كل متقدم والقواعد السارية."
          }
        ],

        disclaimer:
          "يجب تأكيد الأهلية والمستندات والرسوم والتوفر مع هادي للاستشارات. لا يوجد ضمان للموافقة على التأشيرة أو التوظيف.",

        whatsapp: "استفسار واتساب",
        uae: "الإمارات",
        india: "الهند"
      }
    : {
        eyebrow: "VISIT VISAS",
        title: "Europe / Schengen Visit Visa",

        description:
          "We help prepare a Europe or Schengen visit visa file. The consulate of the country you apply through decides the outcome. An appointment or an approval is not guaranteed.",

        assistance: "Assistance we can provide",

        assistanceItems: [
          "Confirm which Schengen destination the visit is for.",
          "Help arrange the papers usually expected in a visit file.",
          "Review the draft information before you attend an appointment, when one exists."
        ],

        requirements: "General requirements",

        requirementItems: [
          "A passport that is valid for the period the authority usually expects.",
          "Photographs and forms in the format requested for that service.",
          "Evidence of the purpose of travel or employment, when the route needs it.",
          "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case."
        ],

        note:
          "The exact list depends on the authority, the employer and the person's circumstances. Do not send original documents until the company confirms what is needed.",

        process: "Application process",

        steps: [
          {
            title: "Contact the team",
            description:
              "Tell us which service you are asking about and the country involved."
          },
          {
            title: "We review eligibility in principle",
            description:
              "We say whether the route can be discussed. This is not an approval."
          },
          {
            title: "Submit the requested documents",
            description:
              "Send copies of the papers we name for that case."
          },
          {
            title: "We assist with the agreed steps",
            description:
              "The company helps prepare the application documents and agreed steps."
          },
          {
            title: "Wait for the decision",
            description:
              "The consulate or relevant authority decides. Timing is not promised."
          }
        ],

        faq: "Frequently asked questions",

        questions: [
          {
            question: "Do you guarantee a visa or a job?",
            answer:
              "No. A visa is decided by the relevant authority. A job is decided by the employer."
          },
          {
            question: "How long does it take?",
            answer:
              "Processing times are set by the relevant authority. HADI-AL-RUHYA MANAGEMENT CONSULTANCY does not publish a promised number of days."
          },
          {
            question: "Are the fees fixed on this page?",
            answer:
              "No. Fees, package items and availability are confirmed with the company before you proceed."
          },
          {
            question: "Can every applicant use this service?",
            answer:
              "No. Eligibility depends on the individual file and on the rules in force at the time."
          }
        ],

        disclaimer:
          "Eligibility, documents, fees and availability must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and employment are not guaranteed.",

        whatsapp: "WhatsApp enquiry",
        uae: "UAE",
        india: "INDIA"
      };

  const whatsappNumbers = [
    {
      country: content.uae,
      numbers: [
        "+971 58 188 5067",
        "+971 55 581 7588"
      ]
    },
    {
      country: content.india,
      numbers: ["+91 86866 08661", "+91 82004 26976"]
    }
  ];

  const europeService = {
    ...service,
    title: content.title
  };

  const formText = {
    ...t,

    formKicker: isArabic
      ? "أرسل استفسارك"
      : "SEND AN ENQUIRY",

    formTitle: isArabic
      ? "استفسر عن تأشيرة زيارة أوروبا"
      : "Enquire about Europe / Schengen visit visa",

    formDescription: isArabic
      ? "شاركنا تفاصيلك وسيقوم فريقنا بمراجعة استفسارك."
      : "Share your details and our team will review your enquiry.",

    disclaimer: content.disclaimer
  };

  return (
    <div
      className="europe-visit-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <main className="europe-visit-main">
        <div className="europe-visit-container">

          <div className="europe-visit-layout">

            {/* LEFT CONTENT */}

            <section className="europe-visit-left">

              {/* INTRODUCTION */}

              <motion.div
                className="europe-visit-intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
              >
                <span className="europe-visit-eyebrow">
                  {content.eyebrow}
                </span>

                <h1>{content.title}</h1>

                <p>{content.description}</p>
              </motion.div>

              {/* ASSISTANCE + REQUIREMENTS */}

              <motion.section
                className="europe-visit-content-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
              >
                <div className="europe-visit-section">
                  <h2>{content.assistance}</h2>

                  <ul className="europe-visit-list">
                    {content.assistanceItems.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="europe-visit-divider" />

                <div className="europe-visit-section">
                  <h2>{content.requirements}</h2>

                  <ul className="europe-visit-list">
                    {content.requirementItems.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>

                  <div className="europe-visit-note">
                    {content.note}
                  </div>
                </div>
              </motion.section>

              {/* APPLICATION PROCESS */}

              <motion.section
                className="europe-visit-content-card europe-visit-process-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
              >
                <h2>{content.process}</h2>

                <div className="europe-visit-timeline">
                  {content.steps.map((step, index) => (
                    <div
                      className="europe-visit-timeline-item"
                      key={index}
                    >
                      <div className="europe-visit-step-number">
                        {index + 1}
                      </div>

                      <div className="europe-visit-step-content">
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* FAQ */}

              <motion.section
                className="europe-visit-content-card europe-visit-faq-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
              >
                <h2>{content.faq}</h2>

                <div className="europe-visit-faq-list">
                  {content.questions.map((item, index) => (
                    <div
                      className="europe-visit-faq-item"
                      key={index}
                    >
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>

                <p className="europe-visit-disclaimer">
                  {content.disclaimer}
                </p>
              </motion.section>

            </section>

            {/* RIGHT ENQUIRY FORM */}

            <aside className="europe-visit-right">

              <motion.div
                className="europe-visit-form-card"
                initial={{ opacity: 0, x: isArabic ? -25 : 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <ServiceEnquiryForm
                  t={formText}
                  service={europeService}
                  formData={formData}
                  handleChange={handleChange}
                  handlePhoneChange={handlePhoneChange}
                  phoneCountry={phoneCountry}
                  status={status}
                  isSubmitting={isSubmitting}
                  handleSubmit={handleSubmit}
                />

                {/* WHATSAPP */}

                <div className="europe-visit-whatsapp">
                  <h3>{content.whatsapp}</h3>

                  {whatsappNumbers.map((group, index) => (
                    <div
                      className="europe-visit-whatsapp-group"
                      key={index}
                    >
                      <h4>{group.country}</h4>

                      {group.numbers.map((number) => (
                        <a
                          href={`https://wa.me/${number.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          key={number}
                        >
                          <MessageCircle size={17} />
                          <span>{number}</span>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>

              </motion.div>

            </aside>

          </div>

        </div>
      </main>
    </div>
  );
};

export default EuropeVisitVisa;
