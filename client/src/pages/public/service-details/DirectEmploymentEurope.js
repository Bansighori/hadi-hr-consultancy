
import React from "react";
import { motion } from "framer-motion";
import {
  Globe2,
  FileText,
  ClipboardCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock3,
  MessageCircle,
} from "lucide-react";

import ServiceEnquiryForm from "../ServiceEnquiryForm";
import "./DirectEmploymentEurope.css";

const content = {
  en: {
    eyebrow: "RECRUITMENT AND EMPLOYMENT",
    title: "Direct Employment in Europe",
    intro:
      "We discuss employment enquiries for Europe and Schengen countries. Rules differ by country. A work permit or a job is not guaranteed, and the employer and the national authority decide.",

    assistanceTitle: "Assistance we can provide",
    assistance: [
      "Identify which European destination the enquiry is about.",
      "Explain the kind of documents that are usually requested.",
      "Assist only with the route the company has confirmed.",
    ],

    requirementsTitle: "General requirements",
    requirements: [
      "A passport that is valid for the period the authority usually expects.",
      "Photographs and forms in the format requested for that service.",
      "Evidence of the purpose of travel or employment, when the route needs it.",
      "Any extra papers HADI-AL-RUHYA MANAGEMENT CONSULTANCY asks for after reviewing the case.",
    ],
    requirementsNote:
      "The exact list depends on the authority, the employer and the person’s circumstances. Do not send original documents until the company confirms what is needed.",

    processTitle: "Application process",
    steps: [
      {
        title: "Contact the team.",
        description:
          "Tell us which service you are asking about and the country involved.",
      },
      {
        title: "We review eligibility in principle.",
        description:
          "We say whether the route can be discussed. This is not an approval.",
      },
      {
        title: "Submit the requested documents.",
        description:
          "Send copies of the papers we name for that case.",
      },
      {
        title: "We assist with the agreed steps.",
        description:
          "The company helps prepare or lodge the application that was confirmed.",
      },
      {
        title: "Wait for the decision.",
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
    ],

    disclaimer:
      "Eligibility, documents, fees and availability must be confirmed with HADI-AL-RUHYA MANAGEMENT CONSULTANCY. Visa approval and employment are not guaranteed.",

    formTitle: "Send an enquiry",
    formKicker: "LET'S DISCUSS YOUR REQUIREMENTS",
    formDescription:
      "Share your details and our team can review your enquiry.",
    formDisclaimer:
      "Submitting an enquiry does not guarantee employment, a work permit or visa approval.",
    formName: "Full name",
    formNamePlaceholder: "Enter your full name",
    formEmail: "Email",
    formEmailPlaceholder: "Enter your email address",
    formCountry: "Country",
    formPhone: "Phone / WhatsApp",
    formPhonePlaceholder: "Enter your phone number",
    formPhoneHint: "Enter 9 digits.",
    formService: "Service interested in",
    formMessage: "Message",
    formMessagePlaceholder: "Tell us about your enquiry",
    formSubmit: "Send message",
    formSubmitting: "Sending...",
    formSuccess: "Your enquiry has been submitted successfully.",
    formError: "Something went wrong. Please try again.",

    contactTitle: "WhatsApp enquiry",
    uae: "UAE",
    india: "INDIA",
  },

  ar: {
    eyebrow: "التوظيف والعمل",
    title: "التوظيف المباشر في أوروبا",
    intro:
      "نناقش استفسارات التوظيف في أوروبا ودول شنغن. تختلف القواعد من دولة إلى أخرى. لا نضمن الحصول على تصريح عمل أو وظيفة، فالقرار يعود إلى صاحب العمل والسلطة الوطنية المختصة.",

    assistanceTitle: "المساعدة التي يمكننا تقديمها",
    assistance: [
      "تحديد الوجهة الأوروبية التي يتعلق بها الاستفسار.",
      "شرح أنواع المستندات المطلوبة عادةً.",
      "تقديم المساعدة فقط وفق المسار الذي تؤكده الشركة.",
    ],

    requirementsTitle: "المتطلبات العامة",
    requirements: [
      "جواز سفر صالح للمدة التي تتطلبها السلطة المختصة عادةً.",
      "صور ونماذج بالتنسيق المطلوب للخدمة.",
      "إثبات الغرض من السفر أو العمل، عندما يتطلب المسار ذلك.",
      "أي مستندات إضافية تطلبها HADI-AL-RUHYA MANAGEMENT CONSULTANCY بعد مراجعة الحالة.",
    ],
    requirementsNote:
      "تعتمد القائمة الدقيقة على السلطة المختصة وصاحب العمل وظروف الشخص. لا ترسل المستندات الأصلية حتى تؤكد الشركة المستندات المطلوبة.",

    processTitle: "عملية التقديم",
    steps: [
      {
        title: "تواصل مع الفريق.",
        description: "أخبرنا بالخدمة التي تستفسر عنها والدولة المعنية.",
      },
      {
        title: "نراجع الأهلية مبدئياً.",
        description: "نوضح ما إذا كان من الممكن مناقشة المسار. وهذا ليس موافقة.",
      },
      {
        title: "أرسل المستندات المطلوبة.",
        description: "أرسل نسخاً من المستندات التي نحددها لحالتك.",
      },
      {
        title: "نساعد في الخطوات المتفق عليها.",
        description: "تساعد الشركة في إعداد أو تقديم الطلب الذي تم تأكيده.",
      },
      {
        title: "انتظر القرار.",
        description: "تتخذ السلطة المختصة أو صاحب العمل القرار. ولا يتم ضمان مدة محددة.",
      },
    ],

    faqTitle: "الأسئلة الشائعة",
    faqs: [
      {
        question: "هل تضمنون الحصول على تأشيرة أو وظيفة؟",
        answer:
          "لا. تقرر السلطة المختصة إصدار التأشيرة، ويقرر صاحب العمل التوظيف.",
      },
      {
        question: "كم تستغرق العملية؟",
        answer:
          "تحدد السلطة المختصة أو صاحب العمل مدة المعالجة. ولا تنشر HADI-AL-RUHYA MANAGEMENT CONSULTANCY مدة زمنية مضمونة.",
      },
      {
        question: "هل الرسوم ثابتة في هذه الصفحة؟",
        answer:
          "لا. يتم تأكيد الرسوم وتفاصيل الباقات والتوافر مع الشركة قبل المتابعة.",
      },
      {
        question: "هل يمكن لكل متقدم استخدام جميع الخدمات؟",
        answer:
          "لا. تعتمد الأهلية على ملف كل شخص والقواعد السارية في ذلك الوقت.",
      },
    ],

    disclaimer:
      "يجب تأكيد الأهلية والمستندات والرسوم والتوافر مع HADI-AL-RUHYA MANAGEMENT CONSULTANCY. لا نضمن الموافقة على التأشيرة أو الحصول على وظيفة.",

    formTitle: "أرسل استفسارك",
    formKicker: "دعنا نناقش متطلباتك",
    formDescription: "شارك بياناتك ليتمكن فريقنا من مراجعة استفسارك.",
    formDisclaimer:
      "إرسال الاستفسار لا يضمن الحصول على وظيفة أو تصريح عمل أو الموافقة على التأشيرة.",
    formName: "الاسم الكامل",
    formNamePlaceholder: "أدخل اسمك الكامل",
    formEmail: "البريد الإلكتروني",
    formEmailPlaceholder: "أدخل بريدك الإلكتروني",
    formCountry: "الدولة",
    formPhone: "الهاتف / واتساب",
    formPhonePlaceholder: "أدخل رقم هاتفك",
    formPhoneHint: "أدخل 9 أرقام.",
    formService: "الخدمة المطلوبة",
    formMessage: "الرسالة",
    formMessagePlaceholder: "أخبرنا عن استفسارك",
    formSubmit: "إرسال الرسالة",
    formSubmitting: "جارٍ الإرسال...",
    formSuccess: "تم إرسال استفسارك بنجاح.",
    formError: "حدث خطأ. يرجى المحاولة مرة أخرى.",

    contactTitle: "استفسار عبر واتساب",
    uae: "الإمارات",
    india: "الهند",
  },
};

const DirectEmploymentEurope = ({
  service,
  imageUrl,
  isArabic,
  formData,
  handleChange,
  handlePhoneChange,
  phoneCountry,
  status,
  isSubmitting,
  handleSubmit,
}) => {
  const t = isArabic ? content.ar : content.en;

  const formTranslations = {
    formTitle: t.formTitle,
    formKicker: t.formKicker,
    formDescription: t.formDescription,
    disclaimer: t.formDisclaimer,
    fullName: t.formName,
    namePlaceholder: t.formNamePlaceholder,
    email: t.formEmail,
    emailPlaceholder: t.formEmailPlaceholder,
    country: t.formCountry,
    phone: t.formPhone,
    phonePlaceholder: t.formPhonePlaceholder,
    phoneHint: t.formPhoneHint,
    serviceInterestedIn: t.formService,
    message: t.formMessage,
    messagePlaceholder: t.formMessagePlaceholder,
    submit: t.formSubmit,
    submitting: t.formSubmitting,
    success: t.formSuccess,
    error: t.formError,
  };

  const assistanceIcons = [Globe2, FileText, CheckCircle2];

  return (
    <div className="direct-europe-page" dir={isArabic ? "rtl" : "ltr"}>
      <div className="direct-europe-layout">
        <main className="direct-europe-content">
          <motion.section
            className="direct-europe-intro"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="direct-europe-eyebrow">{t.eyebrow}</span>

            <h1>{t.title}</h1>

            <p>{t.intro}</p>

            {imageUrl && (
              <div className="direct-europe-image">
                <img src={imageUrl} alt={service?.title || t.title} />
              </div>
            )}
          </motion.section>

          <motion.section
            className="direct-europe-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="direct-europe-section-heading">
              <span className="direct-europe-section-icon">
                <Users size={19} />
              </span>
              <h2>{t.assistanceTitle}</h2>
            </div>

            <div className="direct-europe-assistance-list">
              {t.assistance.map((item, index) => {
                const Icon = assistanceIcons[index];

                return (
                  <div className="direct-europe-assistance-item" key={item}>
                    <span className="direct-europe-small-icon">
                      <Icon size={19} />
                    </span>
                    <p>{item}</p>
                  </div>
                );
              })}
            </div>
          </motion.section>

          <motion.section
            className="direct-europe-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="direct-europe-section-heading">
              <span className="direct-europe-section-icon">
                <FileText size={19} />
              </span>
              <h2>{t.requirementsTitle}</h2>
            </div>

            <ul className="direct-europe-requirements">
              {t.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="direct-europe-note">
              <ShieldCheck size={19} />
              <p>{t.requirementsNote}</p>
            </div>
          </motion.section>

          <motion.section
            className="direct-europe-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="direct-europe-section-heading">
              <span className="direct-europe-section-icon">
                <ClipboardCheck size={19} />
              </span>
              <h2>{t.processTitle}</h2>
            </div>

            <div className="direct-europe-process">
              {t.steps.map((step, index) => (
                <div className="direct-europe-process-item" key={step.title}>
                  <div className="direct-europe-step-number">
                    {index + 1}
                  </div>

                  <div className="direct-europe-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>

                  {index !== t.steps.length - 1 && (
                    <div className="direct-europe-step-line" />
                  )}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="direct-europe-section direct-europe-faq"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            <div className="direct-europe-section-heading">
              <span className="direct-europe-section-icon">
                <MessageCircle size={19} />
              </span>
              <h2>{t.faqTitle}</h2>
            </div>

            <div className="direct-europe-faq-list">
              {t.faqs.map((faq) => (
                <article
                  className="direct-europe-faq-item"
                  key={faq.question}
                >
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </motion.section>

          <div className="direct-europe-disclaimer">
            <ShieldCheck size={19} />
            <p>{t.disclaimer}</p>
          </div>
        </main>

        <aside className="direct-europe-sidebar">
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

          <div className="direct-europe-whatsapp">
            <h3>{t.contactTitle}</h3>

            <div className="direct-europe-contact-group">
              <span>{t.uae}</span>
              <a href="https://wa.me/971507946326" target="_blank" rel="noreferrer">
                <MessageCircle size={17} />
                +971 58 188 5067
              </a>
              <a href="https://wa.me/971507079252" target="_blank" rel="noreferrer">
                <MessageCircle size={17} />
                +971 55 581 7588
              </a>
            </div>

            <div className="direct-europe-contact-group">
              <span>{t.india}</span>
              <a href="https://wa.me/918686608661" target="_blank" rel="noreferrer">
                <MessageCircle size={17} />
                +91 86866 08661
              </a>
              <a href="https://wa.me/918200426976" target="_blank" rel="noreferrer">
                <MessageCircle size={17} />
                ++91 82004 26976
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DirectEmploymentEurope;
