
import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./UAEVisitVisa.css";

const UAEVisitVisa = ({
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
        title: "تأشيرة زيارة الإمارات",
        description:
          "يتم التعامل مع استفسارات تأشيرة الإمارات ضمن خدمات تأشيرات الزيارة الأخرى. يمكن مناقشة المسارات التالية للمتقدم. الموافقة غير مضمونة.",

        routesTitle: "المسارات التي يمكننا مناقشتها",
        routes: [
          {
            title: "تأشيرة زيارة لمدة شهر",
            description:
              "المساعدة في طلب تأشيرة زيارة الإمارات لمدة شهر. الموافقة من اختصاص الجهات المختصة."
          },
          {
            title: "تأشيرة زيارة لمدة شهرين",
            description:
              "المساعدة في طلب تأشيرة زيارة الإمارات لمدة شهرين، وفقاً لشروط الأهلية."
          },
          {
            title: "تأشيرة العمل الحر",
            description:
              "استشارات بشأن تأشيرة العمل الحر في الإمارات. يتم تأكيد الملاءمة والموافقة لكل حالة على حدة."
          },
          {
            title: "تأشيرة المنطقة الحرة (سنتان)",
            description:
              "استشارات بشأن تأشيرة المنطقة الحرة في الإمارات لمدة سنتين. يعتمد التوفر على المنطقة الحرة والمتقدم."
          },
          {
            title: "تجديد تأشيرة A2A",
            description:
              "المساعدة في تجديد تأشيرة A2A عندما تسمح التأشيرة الحالية والمستندات بذلك."
          },
          {
            title: "تجديد تأشيرة B2B",
            description:
              "المساعدة في تجديد تأشيرة B2B بعد مراجعة الحالة مع الشركة."
          }
        ],

        assistanceTitle: "المساعدة التي يمكننا تقديمها",
        assistance: [
          "شرح مسار التأشيرة الإماراتية المناسب قبل تقديم أي مستندات.",
          "تأكيد ما إذا كان الاستفسار يتعلق بزيارة أو تأشيرة عمل حر أو تأشيرة منطقة حرة أو تجديد.",
          "المساعدة في تجهيز المستندات المطلوبة للمسار الذي وافقت عليه الشركة."
        ],

        requirementsTitle: "المتطلبات العامة",
        requirements: [
          "جواز سفر ساري المفعول للفترة التي تتطلبها الجهة المختصة.",
          "صور شخصية ونماذج بالتنسيق المطلوب للخدمة.",
          "إثبات الغرض من السفر أو العمل عندما يتطلب المسار ذلك.",
          "أي مستندات إضافية تطلبها هادي للاستشارات بعد مراجعة الحالة."
        ],

        requirementsNote:
          "تعتمد القائمة الدقيقة على الجهة المختصة وظروف المتقدم. لا ترسل المستندات الأصلية حتى تؤكد الشركة المطلوب.",

        processTitle: "إجراءات التقديم",
        steps: [
          {
            title: "التواصل مع الفريق",
            description:
              "أخبرنا بالخدمة التي تستفسر عنها والدولة المعنية."
          },
          {
            title: "مراجعة الأهلية المبدئية",
            description:
              "نوضح ما إذا كان من الممكن مناقشة المسار. وهذا لا يعني الموافقة."
          },
          {
            title: "تقديم المستندات المطلوبة",
            description:
              "أرسل نسخاً من المستندات التي نحددها لحالتك."
          },
          {
            title: "المساعدة في الخطوات المتفق عليها",
            description:
              "تساعد الشركة في إعداد الطلب أو تقديمه وفق المسار الذي تم تأكيده."
          },
          {
            title: "انتظار القرار",
            description:
              "تتخذ الجهة المختصة أو صاحب العمل القرار. ولا يتم ضمان مدة المعالجة."
          }
        ],

        faqTitle: "الأسئلة الشائعة",
        faqs: [
          {
            question: "هل تضمنون الحصول على تأشيرة أو وظيفة؟",
            answer:
              "لا. يتم تحديد التأشيرة من قبل الجهة المختصة، ويتم تحديد الوظيفة من قبل صاحب العمل."
          },
          {
            question: "كم تستغرق الإجراءات؟",
            answer:
              "تحدد الجهات المختصة أو صاحب العمل مدة المعالجة. لا تنشر هادي للاستشارات مدة زمنية مضمونة."
          },
          {
            question: "هل الرسوم ثابتة في هذه الصفحة؟",
            answer:
              "لا. يتم تأكيد الرسوم وعناصر الباقة والتوفر مع الشركة قبل البدء."
          },
          {
            question: "هل يمكن لكل متقدم استخدام جميع الخدمات؟",
            answer:
              "لا. تعتمد الأهلية على ملف المتقدم والقواعد المعمول بها في ذلك الوقت."
          }
        ],

        disclaimer:
          "يجب تأكيد الأهلية والمستندات والرسوم وتوفر الخدمات مع هادي للاستشارات. لا يوجد ضمان للموافقة على التأشيرة أو التوظيف.",

        whatsappTitle: "استفسار عبر واتساب",
        uae: "الإمارات العربية المتحدة",
        india: "الهند"
      }
    : {
        eyebrow: "VISIT VISAS",
        title: "UAE visit visa",

        description:
          "UAE visa enquiries are handled with the other visit visas. The routes below can be discussed for the applicant. Approval is not guaranteed.",

        routesTitle: "Routes we can discuss",

        routes: [
          {
            title: "1-month visit visa",
            description:
              "Assistance with a one-month UAE visit visa application. Approval rests with the authority."
          },
          {
            title: "2-month visit visa",
            description:
              "Assistance with a two-month UAE visit visa application, subject to eligibility."
          },
          {
            title: "Freelance visa",
            description:
              "Consultancy for a UAE freelance visa. Suitability and approval are confirmed case by case."
          },
          {
            title: "Freezone visa (2 years)",
            description:
              "Consultancy for a two-year UAE freezone visa. Availability depends on the freezone and the applicant."
          },
          {
            title: "A2A visa renewal",
            description:
              "Support for an A2A visa renewal where the current visa and documents allow it."
          },
          {
            title: "B2B visa renewal",
            description:
              "Support for a B2B visa renewal after the case is checked with the company."
          }
        ],

        assistanceTitle: "Assistance we can provide",

        assistance: [
          "Explain which UAE route can be discussed before any papers are filed.",
          "Confirm whether the enquiry is a visit, a freelance or freezone visa, or a renewal.",
          "Help with the papers for the route the company has accepted."
        ],

        requirementsTitle: "General requirements",

        requirements: [
          "A passport that is valid for the period the authority usually expects.",
          "Photographs and forms in the format requested for that service.",
          "Evidence of the purpose of travel or employment, when the route needs it.",
          "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case."
        ],

        requirementsNote:
          "The exact list depends on the authority and the person's circumstances. Do not send original documents until the company confirms what is needed.",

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
              "The authority or employer decides. Timing is not promised."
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
              "No. Eligibility depends on the individual file and the rules in force at the time."
          }
        ],

        disclaimer:
          "Eligibility, documents, fees and availability must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and employment are not guaranteed.",

        whatsappTitle: "WhatsApp enquiry",
        uae: "UAE",
        india: "INDIA"
      };

  return (
    <div
      className="uae-visit-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <section className="uae-visit-main">
        <div className="uae-visit-container uae-visit-layout">

          {/* LEFT CONTENT */}
          <div className="uae-visit-left">

            {/* INTRODUCTION */}
            <motion.div
              className="uae-visit-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="uae-visit-eyebrow">
                {content.eyebrow}
              </span>

              <h1>{content.title}</h1>

              <p>{content.description}</p>
            </motion.div>

            {/* VISA ROUTES */}
            <motion.section
              className="uae-visit-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>{content.routesTitle}</h2>

              <div className="uae-visit-routes">
                {content.routes.map((route, index) => (
                  <motion.div
                    className="uae-visit-route"
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <h3>{route.title}</h3>
                    <p>{route.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* ASSISTANCE */}
            <motion.section
              className="uae-visit-section uae-visit-card"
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
              className="uae-visit-section uae-visit-card uae-visit-gold-card"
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

              <p className="uae-visit-note">
                {content.requirementsNote}
              </p>
            </motion.section>

            {/* APPLICATION PROCESS */}
            <motion.section
              className="uae-visit-section uae-visit-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>{content.processTitle}</h2>

              <div className="uae-visit-steps">
                {content.steps.map((step, index) => (
                  <div className="uae-visit-step" key={index}>
                    <span className="uae-visit-step-number">
                      {index + 1}
                    </span>

                    <div className="uae-visit-step-content">
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* FAQ */}
            <motion.section
              className="uae-visit-section uae-visit-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>{content.faqTitle}</h2>

              <div className="uae-visit-faq-list">
                {content.faqs.map((faq, index) => (
                  <div className="uae-visit-faq" key={index}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </div>

              <p className="uae-visit-disclaimer">
                {content.disclaimer}
              </p>
            </motion.section>

          </div>

          {/* RIGHT ENQUIRY FORM */}
          <aside className="uae-visit-form-card">

            <ServiceEnquiryForm
              t={{
                ...t,

                formKicker: isArabic
                  ? "أرسل استفسارك"
                  : "SEND AN ENQUIRY",

                formTitle: isArabic
                  ? "استفسر عن تأشيرة زيارة الإمارات"
                  : "Enquire about UAE visit visa",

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

            {/* WHATSAPP CONTACTS */}
            <div className="uae-visit-whatsapp">
              <h3>{content.whatsappTitle}</h3>

              <div className="uae-visit-whatsapp-group">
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

              <div className="uae-visit-whatsapp-group">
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

export default UAEVisitVisa;
