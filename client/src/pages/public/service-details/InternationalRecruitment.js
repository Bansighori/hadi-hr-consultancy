
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./InternationalRecruitment.css";

const InternationalRecruitment = ({
  service,
  imageUrl,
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
        eyebrow: "التوظيف الدولي",
        description:
          "تقدم خدمات التوظيف الدولي الدعم لأصحاب العمل والمرشحين المرتبطين بالوجهات التي تتعامل معها هادي للاستشارات. لا ننشر الوظائف الشاغرة على هذا الموقع إلا عند توفر فرصة عمل حقيقية.",
        assistanceTitle: "المساعدة التي يمكننا تقديمها",
        assistance: [
          "استلام متطلبات صاحب العمل أو استفسار المرشح.",
          "شرح الوجهة والخدمة التي يمكن مناقشتها.",
          "المساعدة في جمع المستندات المطلوبة حسب الحالة."
        ],
        requirementsTitle: "المتطلبات العامة",
        requirements: [
          "جواز سفر ساري المفعول.",
          "صور شخصية ونماذج بالتنسيق المطلوب.",
          "إثبات الغرض من السفر أو التوظيف عند الحاجة.",
          "أي مستندات إضافية تطلبها هادي للاستشارات بعد مراجعة الحالة."
        ],
        requirementsNote:
          "تعتمد القائمة الدقيقة على الجهة المختصة وصاحب العمل وظروف الشخص. لا ترسل المستندات الأصلية حتى تؤكد الشركة المطلوب.",
        processTitle: "إجراءات التقديم",
        steps: [
          {
            title: "التواصل مع الفريق",
            description:
              "أخبرنا بالخدمة التي تستفسر عنها والدولة المعنية."
          },
          {
            title: "مراجعة المتطلبات",
            description:
              "نراجع المعلومات والمتطلبات ذات الصلة."
          },
          {
            title: "تقديم المستندات المطلوبة",
            description:
              "أرسل نسخاً من المستندات التي نحددها لحالتك."
          },
          {
            title: "تنسيق الخطوات التالية",
            description:
              "نناقش الخدمات المناسبة والمتطلبات المعمول بها."
          },
          {
            title: "متابعة الإجراءات",
            description:
              "نناقش الإجراءات الإضافية المناسبة حسب الحالة."
          }
        ],
        faqTitle: "الأسئلة الشائعة",
        faqs: [
          {
            question: "هل تضمنون الحصول على وظيفة؟",
            answer:
              "لا. يعتمد التوظيف على توفر الوظيفة واختيار صاحب العمل."
          },
          {
            question: "هل تضمنون الحصول على تأشيرة؟",
            answer:
              "لا. تصدر التأشيرة وفق موافقة الجهات المختصة."
          },
          {
            question: "كم تستغرق الإجراءات؟",
            answer:
              "تعتمد المدة على صاحب العمل والجهات المختصة والإجراءات المطلوبة."
          },
          {
            question: "هل يمكنني إرسال استفسار دون وجود وظيفة مؤكدة؟",
            answer:
              "نعم. يمكنك إرسال استفسار لمراجعته، لكن لا يتم اعتبار الوظيفة مؤكدة دون موافقة صاحب العمل."
          }
        ],
        disclaimer:
          "تعتمد الأهلية والمستندات والرسوم ومدى توفر الخدمات على الحالة والمتطلبات المعمول بها. لا يوجد ضمان للتوظيف أو إصدار التأشيرة أو الموافقة عليها.",
        whatsappTitle: "استفسار عبر واتساب",
        uae: "الإمارات العربية المتحدة",
        india: "الهند"
      }
    : {
        eyebrow: "RECRUITMENT AND EMPLOYMENT",
        description:
          "International recruitment support is for employers and candidates connected to the destinations HADI-AL-RUHYA MANAGEMENT CONSULTANCY handles. We do not publish vacancies on this website unless a real opening is supplied.",
        assistanceTitle: "Assistance we can provide",
        assistance: [
          "Take a brief from an employer or a candidate.",
          "Explain which destination and service can be discussed.",
          "Help collect the documents needed for that brief."
        ],
        requirementsTitle: "General requirements",
        requirements: [
          "A passport that is valid for the period the authority usually expects.",
          "Photographs and forms in the format requested for that service.",
          "Evidence of the purpose of travel or employment, when the route needs it.",
          "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case."
        ],
        requirementsNote:
          "The exact list depends on the authority, the employer and the person's circumstances. Do not send original documents until the company confirms what is needed.",
        processTitle: "Application process",
        steps: [
          {
            title: "Contact the team",
            description:
              "Tell us which service you are asking about and the country involved."
          },
          {
            title: "Review the requirements",
            description:
              "We review the relevant information and requirements."
          },
          {
            title: "Submit the requested documents",
            description:
              "Send copies of the papers we identify for your case."
          },
          {
            title: "Coordinate the next steps",
            description:
              "We discuss suitable services and applicable requirements."
          },
          {
            title: "Follow the process",
            description:
              "We discuss any additional appropriate steps for the case."
          }
        ],
        faqTitle: "Frequently asked questions",
        faqs: [
          {
            question: "Do you guarantee a job?",
            answer:
              "No. Employment depends on vacancy availability and the employer's selection."
          },
          {
            question: "Do you guarantee a visa?",
            answer:
              "No. Visa approval is decided by the relevant authorities."
          },
          {
            question: "How long does the process take?",
            answer:
              "Timing depends on the employer, relevant authorities and the required procedures."
          },
          {
            question: "Can I enquire without a confirmed vacancy?",
            answer:
              "Yes. You can submit an enquiry for review, but employment cannot be treated as confirmed without the employer's approval."
          }
        ],
        disclaimer:
          "Eligibility, documents, fees and service availability depend on the case and applicable requirements. Employment and visa approval are not guaranteed.",
        whatsappTitle: "WhatsApp enquiry",
        uae: "UAE",
        india: "INDIA"
      };

  return (
  <div
    className="international-recruitment-page"
    dir={isArabic ? "rtl" : "ltr"}
  >
    <section className="international-main">
      <div className="international-container international-layout">

        {/* LEFT SIDE: TITLE + DESCRIPTION + CONTENT */}
        <div className="international-left">

          {/* TITLE SECTION */}
          <div className="international-intro">
            <span className="international-eyebrow">
              {content.eyebrow}
            </span>

            <h1>{service.title}</h1>

            <p>{content.description}</p>
          </div>

          {/* SERVICE IMAGE */}
          {imageUrl && (
            <motion.div
              className="international-image-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <img
                src={imageUrl}
                alt={service.title}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </motion.div>
          )}

          {/* ASSISTANCE */}
          <motion.section
            className="international-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{content.assistanceTitle}</h2>

            <ul>
              {content.assistance.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </motion.section>

          {/* REQUIREMENTS */}
          <motion.section
            className="international-card international-gold-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{content.requirementsTitle}</h2>

            <ul>
              {content.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <p className="international-note">
              {content.requirementsNote}
            </p>
          </motion.section>

          {/* APPLICATION PROCESS */}
          <motion.section
            className="international-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{content.processTitle}</h2>

            <div className="international-steps">
              {content.steps.map((step, index) => (
                <div className="international-step" key={index}>
                  <span className="international-step-number">
                    {index + 1}
                  </span>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* FAQ */}
          <motion.section
            className="international-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>{content.faqTitle}</h2>

            <div className="international-faq-list">
              {content.faqs.map((faq, index) => (
                <div className="international-faq" key={index}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>

            <p className="international-disclaimer">
              {content.disclaimer}
            </p>
          </motion.section>

        </div>

        {/* RIGHT SIDE: ENQUIRY FORM */}
        <aside className="international-form-card">

          <ServiceEnquiryForm
            t={{
              ...t,
              formKicker: isArabic
                ? "أرسل استفسارك"
                : "SEND AN ENQUIRY",

              formTitle: isArabic
                ? "استفسر عن خدمات التوظيف الدولي"
                : "Enquire about international recruitment",

              formDescription: isArabic
                ? "شاركنا تفاصيلك وسيقوم فريقنا بمراجعة استفسارك."
                : "Share your details and our team will review your enquiry.",

              disclaimer: content.disclaimer
            }}
            service={service}
            formData={formData}
            handleChange={handleChange}
            handlePhoneChange={handlePhoneChange}
            phoneCountry={phoneCountry}
            status={status}
            isSubmitting={isSubmitting}
            handleSubmit={handleSubmit}
          />

          {/* WHATSAPP */}
          <div className="international-whatsapp">
            <h3>{content.whatsappTitle}</h3>

            <div className="international-whatsapp-group">
              <h4>{content.uae}</h4>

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

            <div className="international-whatsapp-group">
              <h4>{content.india}</h4>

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

        </aside>

      </div>
    </section>
  </div>
);
};

export default InternationalRecruitment;
