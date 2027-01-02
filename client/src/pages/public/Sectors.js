
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Plane,
  Landmark,
  Hotel,
  Utensils,
  Ship,
  Fuel,
  Factory,
  ShoppingBag,
  Boxes,
  Anchor,
  Code,
  GraduationCap,
  Truck,
  HeartPulse,
  ShoppingCart,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";

import "./Sectors.css";

const sectorContent = {
  en: {
    eyebrow: "INDUSTRIES WE SUPPORT",
    title: "Connecting Talent Across Industries.",
    description:
      "Explore industry areas where recruitment requirements and employment opportunities may arise.",
    button: "Discuss Your Requirements",

    sectionEyebrow: "AREAS OF FOCUS",
    sectionTitle: "Explore Employment Sectors",
    sectionDescription:
      "We consider different industry requirements when discussing recruitment needs and relevant opportunities.",

    sectors: [
      {
        number: "01",
        title: "Automation",
        description:
          "Workforce requirements across automation systems, industrial technology and automated operations.",
        icon: Bot,
      },
      {
        number: "02",
        title: "Aviation",
        description:
          "Employment requirements across aviation operations, airport services and related activities.",
        icon: Plane,
      },
      {
        number: "03",
        title: "Finance & Banking",
        description:
          "Professional workforce requirements across banking, financial services and business operations.",
        icon: Landmark,
      },
      {
        number: "04",
        title: "Hospitality",
        description:
          "Employment requirements across hotels, restaurants, resorts and hospitality operations.",
        icon: Hotel,
      },
      {
        number: "05",
        title: "Food Industry",
        description:
          "Workforce requirements across food production, processing, packaging and related operations.",
        icon: Utensils,
      },
      {
        number: "06",
        title: "Marine & Shipping",
        description:
          "Employment requirements across marine services, shipping operations and maritime activities.",
        icon: Ship,
      },
      {
        number: "07",
        title: "Oil & Gas / Energy",
        description:
          "Workforce requirements across energy, oil and gas operations and related industrial activities.",
        icon: Fuel,
      },
      {
        number: "08",
        title: "Production & Manufacturing",
        description:
          "Recruitment requirements across production facilities, manufacturing and industrial operations.",
        icon: Factory,
      },
      {
        number: "09",
        title: "Retail",
        description:
          "Employment requirements across retail operations, customer service and store management.",
        icon: ShoppingBag,
      },
      {
        number: "10",
        title: "Supply Chain",
        description:
          "Workforce requirements across procurement, inventory management and supply chain operations.",
        icon: Boxes,
      },
      {
        number: "11",
        title: "Stevedoring Operations",
        description:
          "Employment requirements across cargo handling, port operations and loading activities.",
        icon: Anchor,
      },
      {
        number: "12",
        title: "Technology & IT",
        description:
          "Professional requirements across software, information technology and digital operations.",
        icon: Code,
      },
      {
        number: "13",
        title: "Education",
        description:
          "Employment requirements across educational institutions, academic support and learning services.",
        icon: GraduationCap,
      },
      {
        number: "14",
        title: "Logistics",
        description:
          "Workforce requirements across transportation, warehousing, distribution and logistics operations.",
        icon: Truck,
      },
      {
        number: "15",
        title: "Healthcare",
        description:
          "Healthcare-related recruitment requirements, subject to professional qualifications and applicable regulations.",
        icon: HeartPulse,
      },
      {
        number: "16",
        title: "E-Commerce",
        description:
          "Employment requirements across online retail, digital commerce and order fulfilment operations.",
        icon: ShoppingCart,
      },
    ],

    closingTitle: "Have a Specific Industry Requirement?",
    closingDescription:
      "Share your workforce or career requirements with our team so we can discuss the relevant next steps.",
    closingButton: "Contact Our Team",

    note:
      "Sector listings are indicative areas of focus, not confirmation of current vacancies or guaranteed placements. Opportunities depend on employer requirements and applicable regulations.",
  },

  ar: {
    eyebrow: "القطاعات التي ندعمها",
    title: "نربط الكفاءات بمختلف القطاعات.",
    description:
      "استكشف المجالات التي قد تتوفر فيها متطلبات التوظيف وفرص العمل.",
    button: "ناقش متطلباتك",

    sectionEyebrow: "مجالات التركيز",
    sectionTitle: "استكشف قطاعات العمل",
    sectionDescription:
      "نراعي متطلبات القطاعات المختلفة عند مناقشة احتياجات التوظيف والفرص المناسبة.",

    sectors: [
      {
        number: "01",
        title: "الأتمتة",
        description:
          "متطلبات القوى العاملة في أنظمة الأتمتة والتكنولوجيا الصناعية والعمليات الآلية.",
        icon: Bot,
      },
      {
        number: "02",
        title: "الطيران",
        description:
          "متطلبات العمل في عمليات الطيران وخدمات المطارات والأنشطة ذات الصلة.",
        icon: Plane,
      },
      {
        number: "03",
        title: "التمويل والخدمات المصرفية",
        description:
          "متطلبات الكفاءات المهنية في البنوك والخدمات المالية وعمليات الأعمال.",
        icon: Landmark,
      },
      {
        number: "04",
        title: "الضيافة",
        description:
          "متطلبات العمل في الفنادق والمطاعم والمنتجعات وعمليات الضيافة.",
        icon: Hotel,
      },
      {
        number: "05",
        title: "الصناعات الغذائية",
        description:
          "متطلبات القوى العاملة في إنتاج الأغذية ومعالجتها وتعبئتها والعمليات ذات الصلة.",
        icon: Utensils,
      },
      {
        number: "06",
        title: "الشحن والنقل البحري",
        description:
          "متطلبات العمل في الخدمات البحرية وعمليات الشحن والأنشطة الملاحية.",
        icon: Ship,
      },
      {
        number: "07",
        title: "النفط والغاز والطاقة",
        description:
          "متطلبات القوى العاملة في عمليات الطاقة والنفط والغاز والأنشطة الصناعية ذات الصلة.",
        icon: Fuel,
      },
      {
        number: "08",
        title: "الإنتاج والتصنيع",
        description:
          "متطلبات التوظيف في مرافق الإنتاج والتصنيع والعمليات الصناعية.",
        icon: Factory,
      },
      {
        number: "09",
        title: "تجارة التجزئة",
        description:
          "متطلبات العمل في عمليات البيع بالتجزئة وخدمة العملاء وإدارة المتاجر.",
        icon: ShoppingBag,
      },
      {
        number: "10",
        title: "سلاسل الإمداد",
        description:
          "متطلبات القوى العاملة في المشتريات وإدارة المخزون وعمليات سلاسل الإمداد.",
        icon: Boxes,
      },
      {
        number: "11",
        title: "عمليات شحن وتفريغ البضائع",
        description:
          "متطلبات العمل في مناولة البضائع وعمليات الموانئ وأنشطة التحميل.",
        icon: Anchor,
      },
      {
        number: "12",
        title: "التكنولوجيا وتقنية المعلومات",
        description:
          "المتطلبات المهنية في البرمجيات وتقنية المعلومات والعمليات الرقمية.",
        icon: Code,
      },
      {
        number: "13",
        title: "التعليم",
        description:
          "متطلبات العمل في المؤسسات التعليمية والدعم الأكاديمي وخدمات التعلم.",
        icon: GraduationCap,
      },
      {
        number: "14",
        title: "الخدمات اللوجستية",
        description:
          "متطلبات القوى العاملة في النقل والتخزين والتوزيع والعمليات اللوجستية.",
        icon: Truck,
      },
      {
        number: "15",
        title: "الرعاية الصحية",
        description:
          "متطلبات التوظيف في مجال الرعاية الصحية وفق المؤهلات المهنية واللوائح المعمول بها.",
        icon: HeartPulse,
      },
      {
        number: "16",
        title: "التجارة الإلكترونية",
        description:
          "متطلبات العمل في البيع بالتجزئة عبر الإنترنت والتجارة الرقمية وتنفيذ الطلبات.",
        icon: ShoppingCart,
      },
    ],

    closingTitle: "هل لديك متطلبات في قطاع معين؟",
    closingDescription:
      "شارك متطلبات القوى العاملة أو اهتماماتك المهنية مع فريقنا لمناقشة الخطوات المناسبة.",
    closingButton: "تواصل مع فريقنا",

    note:
      "تمثل قائمة القطاعات مجالات تركيز عامة ولا تؤكد توفر وظائف حالية أو ضمان التوظيف. تعتمد الفرص على متطلبات أصحاب العمل واللوائح المعمول بها.",
  },
};


const Sectors = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const data = isArabic ? sectorContent.ar : sectorContent.en;

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 65,
      rotateX: 12,
      scale: 0.9,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: (index % 4) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <div className="sectors-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>

        {/* =====================================
            CINEMATIC HERO
        ===================================== */}

        <section className="sectors-hero">

          <div className="sectors-hero-overlay" />

          <div className="sectors-hero-atmosphere">
            <span className="sectors-hero-orb orb-one" />
            <span className="sectors-hero-orb orb-two" />
            <span className="sectors-hero-orb orb-three" />

            <span className="sectors-hero-ring ring-one" />
            <span className="sectors-hero-ring ring-two" />

            <span className="sectors-hero-particle particle-one" />
            <span className="sectors-hero-particle particle-two" />
            <span className="sectors-hero-particle particle-three" />
          </div>

          <motion.div
            className="sectors-container sectors-hero-content"

            initial={{
              opacity: 0,
              y: 65,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <motion.span
              className="sectors-eyebrow"

              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}

              transition={{
                duration: 0.9,
                delay: 0.2,
              }}
            >
              {data.eyebrow}
            </motion.span>

            <motion.h1
              initial={{
                opacity: 0,
                y: 45,
                filter: "blur(10px)",
              }}

              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}

              transition={{
                duration: 1.1,
                delay: 0.35,
              }}
            >
              {data.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.9,
                delay: 0.6,
              }}
            >
              {data.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.8,
                delay: 0.8,
              }}
            >
              <Link to="/contact" className="sectors-button">
                {data.button}
                <ArrowRight size={17} />
              </Link>
            </motion.div>

          </motion.div>

          <motion.div
            className="sectors-hero-bottom-line"

            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}

            transition={{
              duration: 1.5,
              delay: 0.8,
            }}
          />

        </section>


        {/* =====================================
            INDUSTRY SECTORS
        ===================================== */}

        <section className="sectors-section">

          {/* Moving background elements */}

          <div className="sectors-section-decoration">
            <span className="sectors-section-glow glow-one" />
            <span className="sectors-section-glow glow-two" />
            <span className="sectors-section-circle circle-one" />
            <span className="sectors-section-circle circle-two" />
          </div>

          <div className="sectors-container">

            <motion.div
              className="sectors-heading"

              initial={{
                opacity: 0,
                y: 60,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
                amount: 0.3,
              }}

              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <motion.span
                className="sectors-section-eyebrow"

                initial={{ opacity: 0, letterSpacing: "1px" }}
                whileInView={{
                  opacity: 1,
                  letterSpacing: "4px",
                }}

                viewport={{ once: true }}

                transition={{ duration: 1 }}
              >
                {data.sectionEyebrow}
              </motion.span>

              <h2>{data.sectionTitle}</h2>

              <p>{data.sectionDescription}</p>

              <motion.div
                className="sectors-heading-line"

                initial={{ width: 0 }}
                whileInView={{ width: 85 }}

                viewport={{ once: true }}

                transition={{
                  duration: 1,
                  delay: 0.4,
                }}
              />

            </motion.div>


            {/* SECTOR CARDS */}

            <motion.div
              className="sectors-grid"

              initial="hidden"

              whileInView="visible"

              viewport={{
                once: true,
                amount: 0.08,
              }}

              transition={{
                staggerChildren: 0.12,
              }}
            >

              {data.sectors.map((sector, index) => {

                const Icon = sector.icon;

                return (

                  <motion.article
                    className="sector-card"

                    key={sector.number}

                    custom={index}

                    variants={cardVariants}

                    whileHover={{
                      y: -13,
                      scale: 1.025,
                      rotateX: 2,
                      transition: {
                        duration: 0.35,
                      },
                    }}

                    whileTap={{
                      scale: 0.98,
                    }}
                  >

                    <div className="sector-card-shine" />

                    <div className="sector-card-decoration" />

                    <div className="sector-card-top">

                      <span className="sector-number">
                        {sector.number}
                      </span>

                      <motion.span
                        className="sector-icon"

                        whileHover={{
                          rotate: [0, -12, 12, 0],
                          scale: 1.12,
                        }}

                        transition={{
                          duration: 0.55,
                        }}
                      >
                        <Icon
                          size={27}
                          strokeWidth={1.6}
                        />
                      </motion.span>

                    </div>

                    <h3>{sector.title}</h3>

                    <p>{sector.description}</p>

                    <Link
                      to="/contact"
                      className="sector-card-link"
                    >
                      {data.closingButton}

                      <ArrowRight size={15} />

                    </Link>

                    <span className="sector-card-bottom-line" />

                  </motion.article>

                );

              })}

            </motion.div>


            {/* DISCLAIMER */}

            <motion.div
              className="sectors-note"

              initial={{
                opacity: 0,
                x: -45,
              }}

              whileInView={{
                opacity: 1,
                x: 0,
              }}

              viewport={{ once: true }}

              transition={{
                duration: 0.9,
                delay: 0.2,
              }}
            >

              <span className="sectors-note-icon">
                <Landmark size={20} />
              </span>

              <p>{data.note}</p>

            </motion.div>

          </div>

        </section>


        {/* =====================================
            CLOSING CTA
        ===================================== */}

        <section className="sectors-closing">

          <div className="sectors-closing-overlay" />

          <div className="sectors-closing-decoration">
            <span className="closing-orb closing-orb-one" />
            <span className="closing-orb closing-orb-two" />
            <span className="closing-ring" />
          </div>

          <motion.div
            className="sectors-container sectors-closing-content"

            initial={{
              opacity: 0,
              y: 55,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
              amount: 0.3,
            }}

            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <motion.span
              className="sectors-closing-eyebrow"

              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}

              viewport={{ once: true }}

              transition={{ delay: 0.3 }}
            >
              HADI-AL-RUHYA MANAGEMENT CONSULTANCY
            </motion.span>

            <h2>{data.closingTitle}</h2>

            <p>{data.closingDescription}</p>

            <motion.div
              whileHover={{
                scale: 1.06,
                y: -5,
              }}

              whileTap={{
                scale: 0.96,
              }}
            >
              <Link
                to="/contact"
                className="sectors-button"
              >
                {data.closingButton}

                <ArrowRight size={17} />

              </Link>
            </motion.div>

          </motion.div>

        </section>

      </main>

      <PublicFooter />

    </div>
  );
};

export default Sectors;
