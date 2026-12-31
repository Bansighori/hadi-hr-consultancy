
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  MessageCircle,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import "./PublicCTA.css";

const ctaContent = {
  en: {
    eyebrow: "LET'S CONNECT",
    title: "Your Next Opportunity Starts With a Conversation.",
    description:
      "Whether you are looking for your next career opportunity or searching for the right recruitment partner, our team is ready to hear from you.",
    employeeTitle: "Looking for a Job?",
    employeeDescription:
      "Explore employment opportunities and share your career interests with our team.",
    employeeButton: "Explore Careers",
    employerTitle: "Looking for Talent?",
    employerDescription:
      "Tell us about your recruitment requirements and workforce needs.",
    employerButton: "Hire With Us",
    bottomText: "Have a question? We would be happy to hear from you.",
    contactButton: "Contact Our Team",
  },

  ar: {
    eyebrow: "لنتواصل معاً",
    title: "فرصتك القادمة تبدأ بمحادثة.",
    description:
      "سواء كنت تبحث عن فرصة مهنية جديدة أو عن شريك مناسب للتوظيف، فإن فريقنا مستعد للاستماع إليك.",
    employeeTitle: "هل تبحث عن وظيفة؟",
    employeeDescription:
      "استكشف فرص العمل وشارك اهتماماتك المهنية مع فريقنا.",
    employeeButton: "استكشف الوظائف",
    employerTitle: "هل تبحث عن الكفاءات؟",
    employerDescription:
      "أخبرنا عن احتياجات التوظيف ومتطلبات القوى العاملة لديك.",
    employerButton: "وظّف معنا",
    bottomText: "هل لديك سؤال؟ يسعدنا التواصل معك.",
    contactButton: "تواصل مع فريقنا",
  },
};

const PublicCTA = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const data = isArabic ? ctaContent.ar : ctaContent.en;

  return (
    <section
      className={`public-cta ${isArabic ? "cta-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="public-cta-container">

        <motion.div
          className="cta-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="cta-eyebrow">
            <span />
            {data.eyebrow}
            <span />
          </span>

          <h2>{data.title}</h2>

          <p>{data.description}</p>
        </motion.div>

        <div className="cta-options">

          <motion.article
            className="cta-option cta-employee"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -7 }}
          >
            <div className="cta-option-icon">
              <BriefcaseBusiness size={28} strokeWidth={1.5} />
            </div>

            <h3>{data.employeeTitle}</h3>

            <p>{data.employeeDescription}</p>

            <Link to="/careers" className="cta-option-link">
              {data.employeeButton}
              <ArrowRight size={17} />
            </Link>
          </motion.article>

          <motion.article
            className="cta-option cta-employer"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -7 }}
          >
            <div className="cta-option-icon">
              <Building2 size={28} strokeWidth={1.5} />
            </div>

            <h3>{data.employerTitle}</h3>

            <p>{data.employerDescription}</p>

            <Link to="/for-employers" className="cta-option-link">
              {data.employerButton}
              <ArrowRight size={17} />
            </Link>
          </motion.article>

        </div>

        <motion.div
          className="cta-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cta-bottom-text">
            <MessageCircle size={20} />
            <span>{data.bottomText}</span>
          </div>

          <Link to="/contact" className="cta-contact-button">
            {data.contactButton}
            <ArrowRight size={16} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default PublicCTA;
