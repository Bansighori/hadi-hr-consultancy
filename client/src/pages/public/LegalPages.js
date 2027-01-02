
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import "./LegalPages.css";

const email = "info@hadiconsultancy.com";

const content = {
  en: {
    privacy: {
      eyebrow: "PRIVACY",
      title: "Privacy Policy",
      sections: [
        {
          title: "What this page covers",
          text: "This page explains, in plain language, how HADI-AL-RUHYA MANAGEMENT CONSULTANCY handles information sent through this website. It is not a certificate of legal compliance, and it does not claim that the company has been audited or accredited."
        },
        {
          title: "What the forms ask for",
          text: "The contact form asks for your name, email address, phone number, country, the services you are interested in, and your message. The careers form also asks for a preferred country, a job interest, and a CV file."
        },
        {
          title: "How messages are sent",
          text: "Contact messages are sent by email to info@hadiconsultancy.com using the mail settings on the server. If email delivery is not switched on, the website will say so and ask you to write to that address directly."
        },
        {
          title: "How CVs are stored",
          text: "A CV file is sent by email to info@hadiconsultancy.com. The website does not keep the CV file. The website keeps the applicant name, phone number and email address. Allowed files are PDF, DOC and DOCX, within the size limit shown on the form. The applicant record and enquiry are deleted when they are 30 days old or older. A converted client stays on the working list."
        },
        {
          title: "How the information is used",
          text: "We use this information to reply to an enquiry or to consider a future role. We do not sell enquiry or CV data. A honeypot field and a request limit are used to reduce automated spam."
        }
      ],
      emailText: "Use this address to ask about a message or a CV you already sent. Please do not include passport or bank details in the first message.",
      emailButton: "Write an email"
    },

    terms: {
      eyebrow: "TERMS",
      title: "Terms and Conditions",
      sections: [
        {
          title: "How to read these terms",
          text: "These terms explain how to read this website. They are a plain explanation from HADI-AL-RUHYA MANAGEMENT CONSULTANCY. They are not a claim that a regulator has approved the text."
        },
        {
          title: "What the pages describe",
          text: "Pages describe consultancy services. They are not an offer of a visa, a job, a flight, a hotel stay, or a phone. Package items, fees and timing apply only when the company confirms them in writing for that person."
        },
        {
          title: "Who makes the decision",
          text: "Eligibility, documents and availability depend on the relevant authority, the employer and the individual case. Processing times are not guaranteed because the company does not control those decisions."
        },
        {
          title: "Forms and CVs",
          text: "Sending a form or a CV does not create a contract and does not reserve a place. Work starts only when HADI-AL-RUHYA MANAGEMENT CONSULTANCY confirms the service."
        },
        {
          title: "What you send",
          text: "You are responsible for the accuracy of what you send. Do not upload a CV that contains information you are not willing to share with the consultancy for recruitment enquiries."
        }
      ],
      emailText: "Questions about these terms can be sent to this address.",
      emailButton: "Write an email"
    }
  },

  ar: {
    privacy: {
      eyebrow: "الخصوصية",
      title: "سياسة الخصوصية",
      sections: [
        {
          title: "ما الذي توضحه هذه الصفحة؟",
          text: "توضح هذه الصفحة بلغة بسيطة كيفية تعامل HADI HR CONSULTANCY مع المعلومات المرسلة عبر هذا الموقع. وهي ليست شهادة امتثال قانوني ولا تدعي أن الشركة خضعت للتدقيق أو الاعتماد."
        },
        {
          title: "المعلومات التي تطلبها النماذج",
          text: "يطلب نموذج الاتصال اسمك وبريدك الإلكتروني ورقم هاتفك وبلدك والخدمات التي تهتم بها ورسالتك. كما يطلب نموذج الوظائف البلد المفضل والوظيفة المطلوبة وملف السيرة الذاتية."
        },
        {
          title: "كيفية إرسال الرسائل",
          text: "تُرسل رسائل الاتصال إلى info@hadiconsultancy.com عبر إعدادات البريد الإلكتروني على الخادم. إذا لم تكن خدمة البريد الإلكتروني مفعلة، سيطلب منك الموقع إرسال رسالة مباشرة إلى هذا العنوان."
        },
        {
          title: "كيفية التعامل مع السير الذاتية",
          text: "يتم إرسال ملف السيرة الذاتية إلى info@hadiconsultancy.com عبر البريد الإلكتروني. لا يحتفظ الموقع بملف السيرة الذاتية، ولكنه يحتفظ باسم المتقدم ورقم هاتفه وبريده الإلكتروني. الملفات المقبولة هي PDF وDOC وDOCX ضمن الحد الموضح في النموذج. يتم حذف سجل المتقدم والاستفسار عندما يصبح عمرهما 30 يوماً أو أكثر. ويظل العميل الذي تم تحويله ضمن قائمة العمل."
        },
        {
          title: "كيفية استخدام المعلومات",
          text: "نستخدم هذه المعلومات للرد على الاستفسارات أو للنظر في فرص مستقبلية. لا نبيع بيانات الاستفسارات أو السير الذاتية. نستخدم حقلاً مخفياً وحداً للطلبات لتقليل الرسائل الآلية غير المرغوب فيها."
        }
      ],
      emailText: "استخدم هذا العنوان للاستفسار عن رسالة أو سيرة ذاتية أرسلتها مسبقاً. يرجى عدم إرسال بيانات جواز السفر أو الحساب البنكي في الرسالة الأولى.",
      emailButton: "اكتب رسالة بريد إلكتروني"
    },

    terms: {
      eyebrow: "الشروط",
      title: "الشروط والأحكام",
      sections: [
        {
          title: "كيفية قراءة هذه الشروط",
          text: "توضح هذه الشروط كيفية استخدام هذا الموقع. وهي توضيحات مقدمة من HADI HR CONSULTANCY ولا تعني أن جهة تنظيمية قد وافقت على النص."
        },
        {
          title: "ما الذي توضحه الصفحات؟",
          text: "توضح الصفحات خدمات الاستشارات. وهي ليست عرضاً للحصول على تأشيرة أو وظيفة أو رحلة طيران أو إقامة فندقية أو هاتف. ولا تنطبق تفاصيل الباقات والرسوم والمواعيد إلا بعد تأكيد الشركة لها كتابياً للشخص المعني."
        },
        {
          title: "من يتخذ القرار؟",
          text: "تعتمد الأهلية والمستندات والتوافر على الجهة المختصة وصاحب العمل والحالة الفردية. ولا يمكن ضمان أوقات المعالجة لأن الشركة لا تتحكم في تلك القرارات."
        },
        {
          title: "النماذج والسير الذاتية",
          text: "لا يؤدي إرسال نموذج أو سيرة ذاتية إلى إنشاء عقد أو حجز مكان. يبدأ العمل فقط بعد أن تؤكد HADI HR CONSULTANCY الخدمة."
        },
        {
          title: "المعلومات التي ترسلها",
          text: "أنت مسؤول عن دقة المعلومات التي ترسلها. لا تقم بتحميل سيرة ذاتية تحتوي على معلومات لا ترغب في مشاركتها مع الشركة لأغراض الاستفسارات المتعلقة بالتوظيف."
        }
      ],
      emailText: "يمكن إرسال الأسئلة المتعلقة بهذه الشروط إلى هذا العنوان.",
      emailButton: "اكتب رسالة بريد إلكتروني"
    }
  }
};

const LegalPage = ({ type }) => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const page = isArabic ? content.ar[type] : content.en[type];

  const mailSubject =
    type === "privacy"
      ? "Question about Privacy Policy"
      : "Question about Terms and Conditions";

  const mailBody =
    type === "privacy"
      ? "Hello HADI-AL-RUHYA MANAGEMENT CONSULTANCY,\n\nI have a question about your Privacy Policy.\n\nThank you."
      : "Hello HADI-AL-RUHYA MANAGEMENT CONSULTANCY,\n\nI have a question about your Terms and Conditions.\n\nThank you.";

  // Open Gmail compose with the company email already filled in.
  const mailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <div className="legal-page" dir={isArabic ? "rtl" : "ltr"}>
      <PublicHeader />

      <section className="legal-hero">
        <div className="legal-container">
          <span className="legal-eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
        </div>
      </section>

      <main className="legal-main">
        <div className="legal-container">
          <div className="legal-sections">
            {page.sections.map((section, index) => (
              <article className="legal-card" key={index}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </article>
            ))}
          </div>

          <div className="legal-email-card">
            <div className="legal-email-content">
              <a
                href={mailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="legal-email-address"
              >
                {email}
              </a>

              <p>{page.emailText}</p>
            </div>

            <a
              href={mailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="legal-email-button"
            >
              {page.emailButton}
              <ArrowUpRight size={16} />
            </a>
          </div>

          <Link to="/" className="legal-back-button">
            <ArrowLeft size={15} />
            {isArabic ? "العودة إلى الصفحة الرئيسية" : "Back to home"}
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};

export const PrivacyPolicy = () => (
  <LegalPage type="privacy" />
);

export const TermsAndConditions = () => (
  <LegalPage type="terms" />
);

export default LegalPage;
