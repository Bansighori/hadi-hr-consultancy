
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./DirectEmploymentUAE.css";

const DirectEmploymentUAE = ({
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
        eyebrow: "التوظيف والتوظيف المباشر",
        description:
          "نقدم الإرشاد للمرشحين الراغبين في العمل المباشر في دولة الإمارات. توضح الاستشارات مسار التوظيف الذي يمكن مناقشته والمستندات المطلوبة عادةً. ويظل قرار التوظيف بيد صاحب العمل.",
        assistanceTitle: "كيف يمكننا مساعدتك",
        assistance: [
          "مناقشة إمكانية متابعة استفسار التوظيف في الإمارات.",
          "المساعدة في تنظيم السيرة الذاتية والمستندات الداعمة التي تطلبها الشركة.",
          "متابعة التواصل أثناء تنفيذ الخطوات المتفق عليها."
        ],
        requirementsTitle: "المتطلبات العامة",
        requirements: [
          "جواز سفر ساري المفعول للمدة التي تطلبها الجهة المختصة عادةً.",
          "صور شخصية ونماذج بالتنسيق المطلوب للخدمة.",
          "إثبات الغرض من السفر أو التوظيف عندما يتطلب المسار ذلك.",
          "أي مستندات إضافية تطلبها شركة هادي للاستشارات بعد مراجعة الحالة."
        ],
        requirementsNote:
          "تعتمد القائمة الدقيقة على الجهة المختصة وصاحب العمل وظروف الشخص. يرجى عدم إرسال المستندات الأصلية حتى تؤكد الشركة المطلوب.",
        processTitle: "إجراءات التقديم",
        steps: [
          {
            title: "التواصل مع الفريق",
            description:
              "أخبرنا بالخدمة التي تستفسر عنها والدولة المعنية."
          },
          {
            title: "مراجعة الأهلية مبدئياً",
            description:
              "نوضح ما إذا كان بالإمكان مناقشة المسار. وهذه ليست موافقة."
          },
          {
            title: "إرسال المستندات المطلوبة",
            description:
              "أرسل نسخاً من المستندات التي نحددها لهذه الحالة."
          },
          {
            title: "المساعدة في الخطوات المتفق عليها",
            description:
              "تساعد الشركة في إعداد الطلب أو تقديمه بعد تأكيد الإجراءات."
          },
          {
            title: "انتظار القرار",
            description:
              "يصدر القرار من الجهة المختصة أو صاحب العمل. ولا يتم ضمان مدة محددة."
          }
        ],
        faqTitle: "الأسئلة الشائعة",
        faqs: [
          {
            question: "هل تضمنون الحصول على تأشيرة أو وظيفة؟",
            answer:
              "لا. تقرر الجهة المختصة الموافقة على التأشيرة، ويقرر صاحب العمل التوظيف."
          },
          {
            question: "كم تستغرق الإجراءات؟",
            answer:
              "تحدد الجهة المختصة أو صاحب العمل مدة المعالجة. ولا تنشر هادي للاستشارات مدة زمنية مضمونة."
          },
          {
            question: "هل الرسوم ثابتة في هذه الصفحة؟",
            answer:
              "لا. يتم تأكيد الرسوم والخدمات المتضمنة ومدى التوفر مع الشركة قبل المتابعة."
          },
          {
            question: "هل يمكن لكل متقدم استخدام جميع الخدمات؟",
            answer:
              "لا. تعتمد الأهلية على ملف كل شخص والقواعد المعمول بها وقت تقديم الطلب."
          }
        ],
        disclaimer:
          "يجب تأكيد الأهلية والمستندات والرسوم ومدى توفر الخدمة مع هادي للاستشارات. لا يوجد ضمان للموافقة على التأشيرة أو الحصول على وظيفة.",
        enquiryTitle: "أرسل استفسارك",
        whatsappTitle: "استفسار عبر واتساب",
        uae: "الإمارات العربية المتحدة",
        india: "الهند"
      }
    : {
        eyebrow: "RECRUITMENT AND EMPLOYMENT",
        description:
          "We advise candidates who are asking about direct employment in the UAE. The consultancy explains the route that can be discussed and the documents usually required. Hiring is the employer’s decision.",
        assistanceTitle: "Assistance we can provide",
        assistance: [
          "Discuss whether a UAE employment enquiry can be taken forward.",
          "Help organise the CV and supporting papers the company asks for.",
          "Stay in contact while the agreed steps are being handled."
        ],
        requirementsTitle: "General requirements",
        requirements: [
          "A passport that is valid for the period the authority usually expects.",
          "Photographs and forms in the format requested for that service.",
          "Evidence of the purpose of travel or employment, when the route needs it.",
          "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case."
        ],
        requirementsNote:
          "The exact list depends on the authority, the employer and the person’s circumstances. Do not send original documents until the company confirms what is needed.",
        processTitle: "Application process",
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
              "The company helps prepare or lodge the application that was confirmed."
          },
          {
            title: "Wait for the decision",
            description:
              "The authority or the employer decides. Timing is not promised."
          }
        ],
        faqTitle: "Frequently asked questions",
        faqs: [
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
        ],
        disclaimer:
          "Eligibility, documents, fees and availability must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and employment are not guaranteed.",
        enquiryTitle: "Send an enquiry",
        whatsappTitle: "WhatsApp enquiry",
        uae: "UAE",
        india: "INDIA"
      };

  return (
    <div
      className="direct-uae-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <main className="direct-uae-main">
        <div className="direct-uae-container">
          <div className="direct-uae-layout">

            {/* LEFT SIDE: SERVICE CONTENT */}
            <div className="direct-uae-left">

              <motion.header
                className="direct-uae-intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="direct-uae-eyebrow">
                  {content.eyebrow}
                </span>

                <h1>{service.title}</h1>

                <p>{content.description}</p>
              </motion.header>

              {/* DATABASE SERVICE IMAGE */}
              {imageUrl && (
                <motion.div
                  className="direct-uae-image-wrap"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  <img
                    src={imageUrl}
                    alt={service.title}
                    className="direct-uae-service-image"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </motion.div>
              )}

              {/* ASSISTANCE */}
              <motion.section
                className="direct-uae-section"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2>{content.assistanceTitle}</h2>

                <ul className="direct-uae-list">
                  {content.assistance.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </motion.section>

              {/* GENERAL REQUIREMENTS */}
              <motion.section
                className="direct-uae-section direct-uae-highlight-section"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2>{content.requirementsTitle}</h2>

                <ul className="direct-uae-list">
                  {content.requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <p className="direct-uae-note">
                  {content.requirementsNote}
                </p>
              </motion.section>

              {/* APPLICATION PROCESS */}
              <motion.section
                className="direct-uae-section"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2>{content.processTitle}</h2>

                <div className="direct-uae-steps">
                  {content.steps.map((step, index) => (
                    <div
                      className="direct-uae-step"
                      key={index}
                    >
                      <span className="direct-uae-step-number">
                        {index + 1}
                      </span>

                      <div className="direct-uae-step-content">
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* FAQ */}
              <motion.section
                className="direct-uae-section direct-uae-faq-section"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2>{content.faqTitle}</h2>

                <div className="direct-uae-faq-list">
                  {content.faqs.map((faq, index) => (
                    <div
                      className="direct-uae-faq-item"
                      key={index}
                    >
                      <h3>{faq.question}</h3>
                      <p>{faq.answer}</p>
                    </div>
                  ))}
                </div>

                <p className="direct-uae-note direct-uae-disclaimer">
                  {content.disclaimer}
                </p>
              </motion.section>
            </div>

            {/* RIGHT SIDE: ENQUIRY FORM */}
            <aside className="direct-uae-right">
              <div className="direct-uae-form-card">
                <ServiceEnquiryForm
                  t={{
                    ...t,
                    formKicker: isArabic
                      ? "أرسل استفسارك"
                      : "SEND AN ENQUIRY",
                    formTitle: content.enquiryTitle,
                    formDescription: isArabic
                      ? "شاركنا بياناتك وسيقوم فريقنا بمراجعة استفسارك."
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

                {/* WHATSAPP CONTACT DETAILS */}
                <div className="direct-uae-whatsapp">
                  <h3>{content.whatsappTitle}</h3>

                  <div className="direct-uae-whatsapp-group">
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

                  <div className="direct-uae-whatsapp-group">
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
              </div>
            </aside>

          </div>
        </div>
      </main>
    </div>
  );
};

export default DirectEmploymentUAE;
