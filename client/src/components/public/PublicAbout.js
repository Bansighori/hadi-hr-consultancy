
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe2,
  FileCheck2,
  Handshake,
  BriefcaseBusiness,
  ShieldCheck,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import "./PublicAbout.css";

const content = {
  en: {
    eyebrow: "GET TO KNOW US",
    title: "About HADI-AL-RUHYA CONSULTANCY",
    heading: "Connecting people with international employment opportunities.",
    description:
      "HADI-AL-RUHYA CONSULTANCY is an international recruitment and employment consultancy. Our main work includes direct employment in the UAE, European employment enquiries, international recruitment for employers, and candidate registration.",
    supporting:
      "Visa and document services support these routes when needed. We explain what must be confirmed before any step starts.",
    button: "Discover More About Us",
    points: [
      {
        icon: BriefcaseBusiness,
        title: "Recruitment & Employment",
        text: "Supporting candidates and employers with recruitment enquiries.",
      },
      {
        icon: Globe2,
        title: "International Opportunities",
        text: "Employment enquiries covering the UAE, Europe and international markets.",
      },
      {
        icon: FileCheck2,
        title: "Visa & Document Support",
        text: "Supporting services for relevant employment and travel routes.",
      },
      {
        icon: Handshake,
        title: "Practical Guidance",
        text: "Clear information about the requirements that need confirmation.",
      },
    ],
    note:
      "Employment and visa approval are not guaranteed. Eligibility, documents and fees must be confirmed directly with HADI-AL-RUHYA MANAGEMENT CONSULTANCY.",
    visualLabel: "OUR APPROACH",
    visualTitle: "Clear guidance. Practical support.",
    visualText:
      "We help candidates and employers understand the next steps before proceeding.",
  },

  ar: {
    eyebrow: "تعرف علينا",
    title: "عن هادي للموارد البشرية",
    heading: "نربط الأشخاص بفرص العمل الدولية.",
    description:
      "هادي للموارد البشرية شركة استشارات للتوظيف والعمل الدولي. يشمل عملنا الأساسي التوظيف المباشر في الإمارات، واستفسارات العمل في أوروبا، والتوظيف الدولي لأصحاب العمل، وتسجيل المرشحين.",
    supporting:
      "تقدم خدمات التأشيرات والمستندات كخدمات مساندة عند الحاجة. نوضح ما يجب تأكيده قبل البدء بأي خطوة.",
    button: "اكتشف المزيد عنا",
    points: [
      {
        icon: BriefcaseBusiness,
        title: "التوظيف والعمل",
        text: "دعم المرشحين وأصحاب العمل في استفسارات التوظيف.",
      },
      {
        icon: Globe2,
        title: "الفرص الدولية",
        text: "استفسارات العمل في الإمارات وأوروبا والأسواق الدولية.",
      },
      {
        icon: FileCheck2,
        title: "دعم التأشيرات والمستندات",
        text: "خدمات مساندة لمسارات العمل والسفر ذات الصلة.",
      },
      {
        icon: Handshake,
        title: "الإرشاد العملي",
        text: "معلومات واضحة حول المتطلبات التي يجب تأكيدها.",
      },
    ],
    note:
      "التوظيف والموافقة على التأشيرة غير مضمونين. يجب تأكيد الأهلية والمستندات والرسوم مباشرة مع هادي للموارد البشرية.",
    visualLabel: "نهجنا",
    visualTitle: "إرشاد واضح. دعم عملي.",
    visualText:
      "نساعد المرشحين وأصحاب العمل على فهم الخطوات التالية قبل المتابعة.",
  },
};

const PublicAbout = () => {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";
  const data = isArabic ? content.ar : content.en;

  return (
    <section
      className={`public-about ${isArabic ? "about-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="about"
    >
      <div className="public-about-container">

        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
        >
          <div className="about-visual-image" />

          <div className="about-visual-overlay" />

          <div className="about-visual-content">
            <span className="about-visual-label">
              <span />
              {data.visualLabel}
            </span>

            <h3>{data.visualTitle}</h3>

            <p>{data.visualText}</p>
          </div>

          <div className="about-visual-icon">
            <Globe2 size={30} strokeWidth={1.5} />
          </div>

          <div className="about-visual-outline" />
        </motion.div>

        <div className="about-information">

          <motion.div
            className="about-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-eyebrow">
              <span />
              {data.eyebrow}
            </span>

            <h2>{data.title}</h2>

            <h3>{data.heading}</h3>

            <p>{data.description}</p>

            <p>{data.supporting}</p>
          </motion.div>

          <motion.div
            className="about-points"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            {data.points.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  className="about-point"
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                >
                  <div className="about-point-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            className="about-bottom"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/about" className="about-button">
              {data.button}
              <ArrowUpRight size={18} />
            </Link>

            <div className="about-trust">
              <ShieldCheck size={20} />
              <span>{isArabic ? "معلومات واضحة" : "Clear Information"}</span>
            </div>
          </motion.div>

          <p className="about-disclaimer">{data.note}</p>

        </div>
      </div>
    </section>
  );
};

export default PublicAbout;
