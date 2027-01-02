
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Target,
  Eye,
  Handshake,
  ShieldCheck,
  Users,
  Globe2,
  Lightbulb,
  FileCheck,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import "./About.css";

const content = {
  en: {
    eyebrow: "ABOUT HADI",
    title: "Building Connections. Creating Opportunities.",
    subtitle: "YOUR SUCCESS • OUR PRIORITY",
    description:
      "HADI-AL-RUHYA MANAGEMENT CONSULTANCY focuses on international recruitment, employment consultancy and visa-related guidance for candidates and businesses.",
    button: "Explore Our Services",
    imageLabel: "People. Opportunities. Progress.",

    introductionTitle: "Who We Are",
    introduction:
      "HADI-AL-RUHYA MANAGEMENT CONSULTANCY is an international recruitment and employment consultancy dedicated to helping candidates explore career opportunities and supporting employers with their workforce requirements. Our services include UAE manpower recruitment, direct employment consultancy, international recruitment and visa-related guidance. We aim to make the process clearer through communication, practical assistance and an understanding of individual requirements.",

    approachTitle: "Our Approach",
    approachDescription:
      "Every enquiry starts with understanding the individual's or employer's requirements. We review relevant information, explain applicable procedures and discuss possible next steps. We believe people should have clear information before making important recruitment or visa-related decisions.",

    missionTitle: "Our Mission",
    mission:
      "To provide clear, practical and professional consultancy support that helps candidates and employers understand recruitment opportunities, employment requirements and relevant procedures.",

    visionTitle: "Our Vision",
    vision:
      "To become a trusted consultancy that people can approach for honest guidance before committing to a recruitment or visa-related process, while building meaningful connections across international employment markets.",

    valuesEyebrow: "WHAT GUIDES US",
    valuesTitle: "Our Core Values",
    valuesDescription:
      "The principles that shape our services, communication and professional relationships.",

    values: [
      {
        title: "Clarity & Transparency",
        description:
          "We believe in clear communication and explaining requirements without creating unrealistic expectations.",
        icon: ShieldCheck,
      },
      {
        title: "People First",
        description:
          "We take time to understand individual needs, career interests and employer requirements.",
        icon: Users,
      },
      {
        title: "Professional Support",
        description:
          "We value responsible coordination, careful documentation and professional communication.",
        icon: Handshake,
      },
      {
        title: "Global Perspective",
        description:
          "We understand recruitment and consultancy requirements across different international markets.",
        icon: Globe2,
      },
    ],

    expertiseEyebrow: "OUR EXPERTISE",
    expertiseTitle: "Areas of Consultancy",
    expertiseDescription:
      "Our work covers recruitment, employment consultancy and supporting services.",
    expertise: [
      "International recruitment and UAE manpower recruitment",
      "Direct employment consultancy for UAE and Europe",
      "Visit visa consultancy for selected destinations",
      "Documentation, PRO and related clearance assistance",
    ],

    closingTitle: "Let's Explore What's Possible.",
    closingDescription:
      "Whether you are exploring employment opportunities or looking for recruitment support for your business, connect with our team to discuss your requirements.",
    closingButton: "Get in Touch",

    note:
      "All employment opportunities and visa-related services are subject to eligibility, employer requirements, documentation, applicable regulations and approval by the relevant authorities. Employment and visa approval are not guaranteed.",
  },

  ar: {
    eyebrow: "عن هادي",
    title: "نبني العلاقات ونصنع الفرص.",
    subtitle: "نجاحكم • أولويتنا",
    description:
      "تركز شركة هادي للاستشارات والموارد البشرية على التوظيف الدولي والاستشارات المهنية والإرشادات المتعلقة بالتأشيرات للمرشحين والشركات.",
    button: "استكشف خدماتنا",
    imageLabel: "الأشخاص. الفرص. التقدم.",

    introductionTitle: "من نحن",
    introduction:
      "هادي للاستشارات والموارد البشرية شركة متخصصة في التوظيف الدولي واستشارات العمل، وتهدف إلى مساعدة المرشحين في استكشاف الفرص المهنية ودعم أصحاب العمل في تلبية احتياجات القوى العاملة. تشمل خدماتنا توظيف القوى العاملة في الإمارات والاستشارات المتعلقة بالتوظيف المباشر والتوظيف الدولي والإرشادات المتعلقة بالتأشيرات. نسعى إلى توضيح الإجراءات من خلال التواصل والمساعدة العملية وفهم المتطلبات الفردية.",

    approachTitle: "نهجنا",
    approachDescription:
      "يبدأ كل استفسار بفهم احتياجات الفرد أو صاحب العمل. نراجع المعلومات ذات الصلة ونوضح الإجراءات المعمول بها ونناقش الخطوات الممكنة. نؤمن بأهمية حصول الأشخاص على معلومات واضحة قبل اتخاذ قرارات مهمة تتعلق بالتوظيف أو التأشيرات.",

    missionTitle: "رسالتنا",
    mission:
      "تقديم دعم استشاري واضح وعملي ومهني يساعد المرشحين وأصحاب العمل على فهم فرص التوظيف ومتطلبات العمل والإجراءات ذات الصلة.",

    visionTitle: "رؤيتنا",
    vision:
      "أن نصبح جهة استشارية موثوقة يمكن للأشخاص التواصل معها للحصول على إرشادات صادقة قبل البدء في إجراءات التوظيف أو التأشيرات، مع بناء علاقات مهنية ذات قيمة عبر أسواق العمل الدولية.",

    valuesEyebrow: "ما يوجه عملنا",
    valuesTitle: "قيمنا الأساسية",
    valuesDescription:
      "المبادئ التي توجه خدماتنا وتواصلنا وعلاقاتنا المهنية.",

    values: [
      {
        title: "الوضوح والشفافية",
        description:
          "نؤمن بالتواصل الواضح وشرح المتطلبات دون تقديم توقعات غير واقعية.",
        icon: ShieldCheck,
      },
      {
        title: "الأشخاص أولاً",
        description:
          "نحرص على فهم الاحتياجات الفردية والاهتمامات المهنية ومتطلبات أصحاب العمل.",
        icon: Users,
      },
      {
        title: "الدعم المهني",
        description:
          "نقدّر التنسيق المسؤول والاهتمام بالمستندات والتواصل المهني.",
        icon: Handshake,
      },
      {
        title: "منظور عالمي",
        description:
          "نراعي متطلبات التوظيف والاستشارات في مختلف الأسواق الدولية.",
        icon: Globe2,
      },
    ],

    expertiseEyebrow: "خبراتنا",
    expertiseTitle: "مجالات الاستشارات",
    expertiseDescription:
      "يشمل عملنا التوظيف والاستشارات المهنية والخدمات المساندة.",
    expertise: [
      "التوظيف الدولي وتوظيف القوى العاملة في الإمارات",
      "استشارات التوظيف المباشر في الإمارات وأوروبا",
      "استشارات تأشيرات الزيارة لوجهات محددة",
      "المستندات وخدمات PRO والمساعدة في إجراءات التخليص",
    ],

    closingTitle: "لنستكشف الإمكانيات معاً.",
    closingDescription:
      "سواء كنت تستكشف فرص العمل أو تبحث عن دعم التوظيف لشركتك، تواصل مع فريقنا لمناقشة متطلباتك.",
    closingButton: "تواصل معنا",

    note:
      "تخضع جميع فرص العمل والخدمات المتعلقة بالتأشيرات للأهلية ومتطلبات أصحاب العمل والمستندات واللوائح المعمول بها وموافقة الجهات المختصة. لا يوجد ضمان للتوظيف أو الموافقة على التأشيرة.",
  },
};

const About = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const data = isArabic ? content.ar : content.en;

  return (
    <div className="about-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>
        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-overlay" />

          <div className="about-container about-hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="about-eyebrow">
                {data.eyebrow}
              </span>

              <h1>{data.title}</h1>

              <span className="about-hero-tagline">
                {data.subtitle}
              </span>

              <p>{data.description}</p>

              <Link
                to="/services"
                className="about-primary-button"
              >
                {data.button}
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="about-introduction">
          <div className="about-container about-intro-grid">
            <motion.div
              className="about-intro-image"
              initial={{ opacity: 0, x: isArabic ? 35 : -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
                alt="Professionals collaborating in a workplace"
              />

              <div className="about-image-caption">
                <span>{data.imageLabel}</span>
              </div>
            </motion.div>

            <motion.div
              className="about-intro-content"
              initial={{ opacity: 0, x: isArabic ? -35 : 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="about-section-eyebrow">
                {data.eyebrow}
              </span>

              <h2>{data.introductionTitle}</h2>

              <p>{data.introduction}</p>

              <div className="about-approach">
                <div className="about-approach-icon">
                  <Lightbulb size={24} />
                </div>

                <div>
                  <h3>{data.approachTitle}</h3>
                  <p>{data.approachDescription}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="about-purpose">
          <div className="about-container about-purpose-grid">
            <motion.article
              className="about-purpose-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="about-purpose-icon">
                <Target size={27} />
              </span>

              <h3>{data.missionTitle}</h3>
              <p>{data.mission}</p>
            </motion.article>

            <motion.article
              className="about-purpose-card about-purpose-dark"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="about-purpose-icon">
                <Eye size={27} />
              </span>

              <h3>{data.visionTitle}</h3>
              <p>{data.vision}</p>
            </motion.article>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="about-values">
          <div className="about-container">
            <motion.div
              className="about-values-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="about-section-eyebrow">
                {data.valuesEyebrow}
              </span>

              <h2>{data.valuesTitle}</h2>
              <p>{data.valuesDescription}</p>
            </motion.div>

            <div className="about-values-grid">
              {data.values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <motion.article
                    className="about-value-card"
                    key={value.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -7 }}
                  >
                    <span className="about-value-icon">
                      <Icon size={26} />
                    </span>

                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="about-expertise">
          <div className="about-container">
            <motion.div
              className="about-values-heading"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="about-section-eyebrow">
                {data.expertiseEyebrow}
              </span>

              <h2>{data.expertiseTitle}</h2>
              <p>{data.expertiseDescription}</p>
            </motion.div>

            <div className="about-expertise-list">
              {data.expertise.map((item, index) => (
                <motion.div
                  className="about-expertise-item"
                  key={index}
                  initial={{ opacity: 0, x: isArabic ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <span>
                    <FileCheck size={20} />
                  </span>
                  <p>{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section className="about-disclaimer">
          <div className="about-container">
            <ShieldCheck size={23} />
            <p>{data.note}</p>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="about-closing">
          <div className="about-container about-closing-content">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>{data.closingTitle}</h2>
              <p>{data.closingDescription}</p>

              <Link
                to="/contact"
                className="about-primary-button"
              >
                {data.closingButton}
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};

export default About;
