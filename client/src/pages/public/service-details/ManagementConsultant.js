
import React from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  FileText,
  ClipboardCheck,
  Users,
  ShieldCheck,
  MessageCircle,
  AlertCircle,
} from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./ManagementConsultant.css";

const content = {
  en: {
    eyebrow: "MANAGEMENT CONSULTANT SERVICES",
    title: "Management Consultant Services",
    intro:
      "Management consultant services are provided for a UAE employer only when that employer has confirmed the vacancy. This follows the official employment route. It is not a visit arranged so a candidate can look for work. A job is not guaranteed.",

    assistanceTitle: "Assistance we can provide",
    assistance: [
      "Explain the management consultant service before any step is taken.",
      "Discuss a vacancy only when an employer has confirmed it.",
      "Help organise the papers requested for that confirmed case.",
    ],

    coverageTitle: "What this covers",
coverage: [
  "Register a CV for a current or later vacancy.",
  "A candidate is introduced only after the employer confirms the opening.",
  "Guidance on the documents usually requested for that vacancy.",
  "Support with the employment file the employer has agreed to proceed with.",
  "A work permit, when required, is filed through the official UAE process for that employer."
],
coverageNote:
  "A job, a work permit and a visa are not guaranteed. Eligibility and documents must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY.",

    requirementsTitle: "General requirements",
    requirements: [
      "A passport that is valid for the period the authority usually expects.",
      "Photographs and forms in the format requested for that service.",
      "Evidence of the purpose of travel or employment, when the route needs it.",
      "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case.",
    ],
    requirementsNote:
      "The exact list depends on the authority, the employer and the person's circumstances. Do not send original documents until the company confirms what is needed.",

    processTitle: "Application process",
    steps: [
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
],

faqTitle: "Frequently asked questions",
faqs: [
  {
    question: "Do you guarantee a visa or a job?",
    answer:
      "No. A visa is decided by the relevant authority. A job is decided by the employer.",
  },
  {
    question: "How long does it take?",
    answer:
      "Processing times are set by the authority or employer.HADI-AL-RUHYA MANAGEMENT CONSULTANCY does not publish a promised number of days.",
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
],
    

    disclaimer:
      "A job, work permit and visa are not guaranteed. Eligibility and documents must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY and the relevant employer or authority.",

    formTitle: "Enquire about management consultant services",
    formKicker: "SEND AN ENQUIRY",
    formDescription:
      "Share your details and our team will review your enquiry.",
    formDisclaimer:
      "Your information will be used to review and respond to your enquiry.",
  },

  ar: {
    eyebrow: "خدمات الاستشارات الإدارية",
    title: "خدمات الاستشارات الإدارية",
    intro:
      "تُقدم خدمات الاستشارات الإدارية لصاحب العمل في دولة الإمارات فقط بعد تأكيد توفر الوظيفة. ويتم ذلك وفق إجراءات التوظيف الرسمية. ولا تُعد هذه الخدمة ترتيباً لزيارة بغرض البحث عن عمل. ولا يوجد ضمان للحصول على وظيفة.",

    assistanceTitle: "المساعدة التي يمكننا تقديمها",
    assistance: [
      "شرح خدمة الاستشارات الإدارية قبل اتخاذ أي خطوة.",
      "مناقشة الوظيفة فقط بعد تأكيدها من صاحب العمل.",
      "المساعدة في تنظيم المستندات المطلوبة للحالة المؤكدة.",
    ],

    coverageTitle: "ما الذي تشملُه الخدمة",
    coverage: [
      "تسجيل السيرة الذاتية للوظائف الحالية أو المستقبلية.",
      "لا يتم تقديم المرشح إلا بعد تأكيد صاحب العمل للوظيفة.",
      "إرشادات حول المستندات المطلوبة عادةً للوظيفة.",
      "المساعدة في ملف التوظيف الذي وافق صاحب العمل على استكماله.",
      "عند الحاجة، يتم تقديم طلب تصريح العمل عبر الإجراءات الرسمية في دولة الإمارات لصاحب العمل المعني.",
    ],

    requirementsTitle: "المتطلبات العامة",
    requirements: [
      "جواز سفر صالح للمدة التي تطلبها الجهات المختصة عادةً.",
      "صور شخصية ونماذج بالتنسيق المطلوب للخدمة.",
      "إثبات الغرض من السفر أو التوظيف عندما تتطلب الإجراءات ذلك.",
      "أي مستندات إضافية تطلبها شركة هادي للموارد البشرية بعد مراجعة الحالة.",
    ],
    requirementsNote:
      "تعتمد القائمة الدقيقة على الجهة المختصة وصاحب العمل وظروف الشخص. لا ترسل المستندات الأصلية قبل تأكيد الشركة للمطلوب.",

    processTitle: "إجراءات التقديم",
    steps: [
      {
        title: "التواصل مع الفريق",
        description: "أخبرنا بالخدمة المطلوبة وشارك بيانات التواصل الخاصة بك.",
      },
      {
        title: "تسجيل السيرة الذاتية ومراجعتها",
        description: "نراجع الملف الشخصي ونسجل السيرة الذاتية للنظر فيها.",
      },
      {
        title: "تأكيد الوظيفة من صاحب العمل",
        description: "لا يتم تقديم المرشح إلا بعد تأكيد صاحب العمل توفر الوظيفة.",
      },
      {
        title: "إعداد ملف التوظيف",
        description: "نساعد في تنظيم المستندات وفق إجراءات التوظيف التي أكدها صاحب العمل.",
      },
      {
        title: "الإجراءات الرسمية والقرار",
        description: "يتولى صاحب العمل والجهات المختصة في دولة الإمارات الإجراءات الرسمية واتخاذ القرارات.",
      },
    ],

    faqTitle: "الأسئلة الشائعة",
    faqs: [
      {
        question: "هل تضمنون الحصول على وظيفة؟",
        answer:
          "لا. قرار التوظيف يعود إلى صاحب العمل. ولا يتم تقديم المرشح إلا بعد تأكيد توفر الوظيفة.",
      },
      {
        question: "هل يمكنني تسجيل سيرتي الذاتية دون وجود وظيفة مؤكدة؟",
        answer:
          "نعم. يمكنك تسجيل سيرتك الذاتية للنظر فيها للوظائف الحالية أو المستقبلية. ولا يضمن التسجيل الحصول على وظيفة.",
      },
      {
        question: "هل تصريح العمل مضمون؟",
        answer:
          "لا. يخضع تصريح العمل لمتطلبات صاحب العمل وقرار الجهات المختصة في دولة الإمارات.",
      },
      {
        question: "كم تستغرق الإجراءات؟",
        answer:
          "تعتمد المدة على صاحب العمل والجهات المختصة. ولا تضمن شركة هادي للموارد البشرية مدة زمنية محددة.",
      },
    ],

    disclaimer:
      "لا يوجد ضمان للحصول على وظيفة أو تصريح عمل أو تأشيرة. يجب تأكيد الأهلية والمستندات مع شركة هادي للموارد البشرية وصاحب العمل أو الجهة المختصة.",

    formTitle: "استفسر عن خدمات الاستشارات الإدارية",
    formKicker: "إرسال استفسار",
    formDescription: "شارك بياناتك وسيقوم فريقنا بمراجعة استفسارك.",
    formDisclaimer:
      "سيتم استخدام معلوماتك لمراجعة استفسارك والرد عليه.",
  },
};

const whatsappContacts = [
  {
    country: "UAE",
    numbers: [
      { label: "+971 58 188 5067", value: "971581885067" },
      { label: "+971 55 581 7588", value: "971555817588" },
    ],
  },
  {
    country: "INDIA",
    numbers: [
      { label: "+91 86866 08661", value: "918686608661" },
      { label: "+91 82004 26976", value: "+918200426976" }
    ],
  },
];

function WhatsAppContacts({ isArabic }) {
  return (
    <div className="management-whatsapp">
      <h3>{isArabic ? "استفسار عبر واتساب" : "WhatsApp enquiry"}</h3>

      {whatsappContacts.map((group) => (
        <div className="management-contact-group" key={group.country}>
          <span>{group.country}</span>

          {group.numbers.map((number) => (
            <a
              href={`https://wa.me/${number.value}`}
              target="_blank"
              rel="noreferrer"
              key={number.value}
            >
              <MessageCircle size={17} />
              {number.label}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ManagementConsultant({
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
  handleSubmit,
}) {
  const page = isArabic ? content.ar : content.en;

  const formTranslations = {
    ...t,
    ...page,
  };

  return (
    <div
      className="management-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="management-layout">
        <main className="management-content">
          <motion.section
            className="management-intro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="management-eyebrow">
              {page.eyebrow}
            </span>

            <h1>{service?.title || page.title}</h1>
            <p>{page.intro}</p>
          </motion.section>

          {imageUrl && (
            <div className="management-image">
              <img
                src={imageUrl}
                alt={service?.title || page.title}
              />
            </div>
          )}

          <section className="management-section">
            <div className="management-section-heading">
              <span className="management-section-icon">
                <BriefcaseBusiness size={19} />
              </span>
              <h2>{page.coverageTitle}</h2>
            </div>

            <ul className="management-list">
  {page.coverage.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>

{page.coverageNote && (
  <p className="management-coverage-note">
    {page.coverageNote}
  </p>
)}
          </section>

          <section className="management-section">
            <div className="management-section-heading">
              <span className="management-section-icon">
                <Users size={19} />
              </span>
              <h2>{page.assistanceTitle}</h2>
            </div>

            <ul className="management-list">
              {page.assistance.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="management-section">
            <div className="management-section-heading">
              <span className="management-section-icon">
                <FileText size={19} />
              </span>
              <h2>{page.requirementsTitle}</h2>
            </div>

            <ul className="management-list">
              {page.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <div className="management-note">
              <AlertCircle size={18} />
              <p>{page.requirementsNote}</p>
            </div>
          </section>

          <section className="management-section">
            <div className="management-section-heading">
              <span className="management-section-icon">
                <ClipboardCheck size={19} />
              </span>
              <h2>{page.processTitle}</h2>
            </div>

            <div className="management-process">
              {page.steps.map((step, index) => (
                <div className="management-process-item" key={index}>
                  <span className="management-step-number">
                    {index + 1}
                  </span>

                  <div className="management-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="management-section management-faq">
            <div className="management-section-heading">
              <span className="management-section-icon">
                <ShieldCheck size={19} />
              </span>
              <h2>{page.faqTitle}</h2>
            </div>

            <div className="management-faq-list">
              {page.faqs.map((faq, index) => (
                <div className="management-faq-item" key={index}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="management-disclaimer">
            <AlertCircle size={18} />
            <p>{page.disclaimer}</p>
          </div>
        </main>

        <aside className="management-sidebar">
          <ServiceEnquiryForm
            t={formTranslations}
            service={service}
            formData={formData}
            handleChange={handleChange}
            handlePhoneChange={handlePhoneChange}
            phoneCountry={phoneCountry}
            status={status}
            isSubmitting={isSubmitting}
            handleSubmit={handleSubmit}
          />

          <WhatsAppContacts isArabic={isArabic} />
        </aside>
      </div>
    </div>
  );
}
