
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  BriefcaseBusiness,
  Sparkles,
  MoveUpRight,
  ShieldCheck,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import "./PublicHero.css";

const heroImages = [
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=90",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2200&q=90",
];

const slides = {
  en: [
    {
      eyebrow: "YOUR SUCCESS • OUR PRIORITY",
      tag: "GLOBAL RECRUITMENT",
      title: "Connecting Global Talent With Global Opportunities.",
      description:
        "Discover professional recruitment and employment consultancy services connecting candidates and employers across international markets.",
      button: "Explore Our Services",
      link: "/services",
      number: "01",
      focus: "Recruitment & Global Opportunities",
    },
    {
      eyebrow: "CAREER OPPORTUNITIES",
      tag: "YOUR NEXT CHAPTER",
      title: "Your Next Career Move Starts Here.",
      description:
        "Explore recruitment opportunities and connect with a team committed to helping candidates and employers move forward.",
      button: "Contact Our Team",
      link: "/contact",
      number: "02",
      focus: "Career Guidance & Opportunities",
    },
    {
      eyebrow: "GLOBAL MANPOWER SOLUTIONS",
      tag: "BUILDING THE FUTURE",
      title: "Building Stronger Teams. Creating Opportunities.",
      description:
        "Supporting recruitment enquiries across industries through professional coordination and workforce solutions.",
      button: "Explore Careers",
      link: "/careers",
      number: "03",
      focus: "Workforce & Recruitment Solutions",
    },
  ],
  ar: [
    {
      eyebrow: "نجاحكم • أولويتنا",
      tag: "التوظيف العالمي",
      title: "نربط المواهب العالمية بالفرص العالمية.",
      description:
        "اكتشف خدمات الاستشارات المهنية والتوظيف التي تربط المرشحين وأصحاب العمل في الأسواق الدولية.",
      button: "استعرض خدماتنا",
      link: "/services",
      number: "01",
      focus: "التوظيف والفرص الدولية",
    },
    {
      eyebrow: "فرص مهنية",
      tag: "خطوتك القادمة",
      title: "رحلتك المهنية القادمة تبدأ هنا.",
      description:
        "استكشف فرص التوظيف وتواصل مع فريق ملتزم بمساعدة المرشحين وأصحاب العمل على التقدم.",
      button: "تواصل مع فريقنا",
      link: "/contact",
      number: "02",
      focus: "التوجيه والفرص المهنية",
    },
    {
      eyebrow: "حلول القوى العاملة الدولية",
      tag: "نبني المستقبل",
      title: "نبني فرقاً أقوى ونصنع الفرص.",
      description:
        "ندعم استفسارات التوظيف في مختلف القطاعات من خلال التنسيق المهني وحلول القوى العاملة.",
      button: "استكشف الوظائف",
      link: "/careers",
      number: "03",
      focus: "حلول التوظيف والقوى العاملة",
    },
  ],
};

const PublicHero = () => {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";
  const currentSlides = isArabic ? slides.ar : slides.en;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
  }, [language]);

  useEffect(() => {
  const timer = setInterval(() => {
    setActiveSlide((previous) => (previous + 1) % currentSlides.length);
  }, 4000);

  return () => clearInterval(timer);
}, [currentSlides.length]);

  const nextSlide = () => {
    setActiveSlide((previous) => (previous + 1) % currentSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (previous) => (previous - 1 + currentSlides.length) % currentSlides.length
    );
  };

  const slide = currentSlides[activeSlide];

  return (
    <section
      className={`public-hero-v2 ${isArabic ? "hero-v2-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          className="hero-v2-image"
          style={{ backgroundImage: `url("${heroImages[activeSlide]}")` }}
          initial={{ opacity: 0, scale: 1.13 }}
          animate={{ opacity: 1, scale: 1.04 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="hero-v2-overlay" />
      <div className="hero-v2-grid" />
      <div className="hero-v2-noise" />

      {/* Continuous ambient effects */}
      <motion.div
        className="hero-v2-glow hero-v2-glow-one"
        animate={{
          x: [0, 45, 0],
          y: [0, -35, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="hero-v2-glow hero-v2-glow-two"
        animate={{
          x: [0, -35, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="hero-v2-orbit hero-v2-orbit-one"
        animate={{ rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        <span />
      </motion.div>

      <motion.div
        className="hero-v2-orbit hero-v2-orbit-two"
        animate={{ rotate: -360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        <span />
      </motion.div>

      <div className="hero-v2-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <motion.span
            key={index}
            className={`hero-v2-particle particle-${index + 1}`}
            animate={{
              y: [0, -25 - (index % 4) * 8, 0],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.7, 1.2, 0.7],
            }}
            transition={{
              duration: 4 + (index % 4),
              delay: index * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="hero-v2-side-label">
        <span>HADI-AL-RUHYA MANAGEMENT CONSULTANCY</span>
        <i />
      </div>

      <div className="hero-v2-container">
        <div className="hero-v2-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${language}-${activeSlide}`}
              className="hero-v2-copy"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="hero-v2-eyebrow"
                initial={{ opacity: 0, x: isArabic ? 25 : -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.7 }}
              >
                <span className="hero-v2-eyebrow-line" />
                {slide.eyebrow}
              </motion.div>

              <motion.div
                className="hero-v2-tag"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
              >
                <Sparkles size={15} />
                <span>{slide.tag}</span>
              </motion.div>

              <motion.h1
                className="hero-v2-title"
                initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.3, duration: 0.9 }}
              >
                {slide.title}
              </motion.h1>

              <motion.div
                className="hero-v2-title-line"
                initial={{ width: 0 }}
                animate={{ width: 105 }}
                transition={{ delay: 0.75, duration: 0.8 }}
              />

              <motion.p
                className="hero-v2-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
              >
                {slide.description}
              </motion.p>

              <motion.div
                className="hero-v2-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.7 }}
              >
                <Link to={slide.link} className="hero-v2-primary">
                  <span>{slide.button}</span>
                  <ArrowUpRight size={19} />
                </Link>

                <Link to="/contact" className="hero-v2-secondary">
                  <span>{isArabic ? "تحدث إلينا" : "Talk to Our Team"}</span>
                  <MoveUpRight size={17} />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="hero-v2-bottom"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <div className="hero-v2-trust">
              <div className="hero-v2-trust-icon">
                <Globe2 size={20} />
              </div>
              <div>
                <span className="hero-v2-trust-label">
                  {isArabic ? "مجال عملنا" : "OUR EXPERTISE"}
                </span>
                <strong>
                  {isArabic
                    ? "استشارات التوظيف والعمل الدولي"
                    : "International Recruitment & Employment"}
                </strong>
              </div>
            </div>

            <div className="hero-v2-controls">
              <div className="hero-v2-counter">
                <strong>{slide.number}</strong>
                <span>/</span>
                <span>03</span>
              </div>

              <div className="hero-v2-progress">
                {currentSlides.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={activeSlide === index ? "true" : undefined}
                    className={activeSlide === index ? "active" : ""}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="hero-v2-arrow"
                onClick={previousSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                className="hero-v2-arrow"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating information card */}
        <motion.div
          className="hero-v2-floating-card"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="hero-v2-card-top">
            <span className="hero-v2-card-icon">
              <BriefcaseBusiness size={23} />
            </span>
            <span className="hero-v2-card-status">
              <i />
              {isArabic ? "حلول مهنية" : "PROFESSIONAL SOLUTIONS"}
            </span>
          </div>

          <span className="hero-v2-card-label">
            {isArabic ? "تركيزنا" : "OUR FOCUS"}
          </span>

          <AnimatePresence mode="wait">
            <motion.strong
              key={`${language}-${activeSlide}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {slide.focus}
            </motion.strong>
          </AnimatePresence>

          <div className="hero-v2-card-footer">
            <span>
              <ShieldCheck size={15} />
              {isArabic ? "دعم وتنسيق مهني" : "Professional support"}
            </span>
            <Sparkles size={17} />
          </div>
        </motion.div>
      </div>

      <div className="hero-v2-disclaimer">
        {isArabic
          ? "التوظيف والموافقة على التأشيرة غير مضمونين. يجب تأكيد الأهلية والمستندات."
          : "Employment and visa approval are not guaranteed. Eligibility and documents must be confirmed."}
      </div>
    </section>
  );
};

export default PublicHero;
