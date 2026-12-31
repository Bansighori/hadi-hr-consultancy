
import React, { useContext } from "react";
import { motion } from "framer-motion";
import {
  MessageSquareText,
  ClipboardCheck,
  Users,
  FileCheck2,
  ArrowDown,
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import "./PublicProcess.css";

const processContent = {
  en: {
    eyebrow: "HOW WE WORK",
    title: "A Clear Process. A Better Way Forward.",
    description:
      "Every recruitment journey starts with understanding the requirements and confirming the necessary details.",
    steps: [
      {
        number: "01",
        title: "Initial Enquiry",
        description:
          "Share your employment requirements or career enquiry with our team.",
        icon: MessageSquareText,
      },
      {
        number: "02",
        title: "Review & Verification",
        description:
          "We review the information, documents and relevant requirements.",
        icon: ClipboardCheck,
      },
      {
        number: "03",
        title: "Opportunity Coordination",
        description:
          "Relevant recruitment opportunities and employer requirements are considered.",
        icon: Users,
      },
      {
        number: "04",
        title: "Next Steps",
        description:
          "The applicable process is discussed after the opportunity and requirements are confirmed.",
        icon: FileCheck2,
      },
    ],
    note:
      "The process, eligibility, fees and timelines depend on the specific opportunity and applicable requirements. Employment and visa approval are not guaranteed.",
  },

  ar: {
    eyebrow: "كيف نعمل",
    title: "خطوات واضحة نحو مستقبل أفضل.",
    description:
      "تبدأ كل رحلة توظيف بفهم المتطلبات والتأكد من التفاصيل اللازمة.",
    steps: [
      {
        number: "01",
        title: "الاستفسار الأولي",
        description:
          "شارك متطلبات التوظيف أو استفسارك المهني مع فريقنا.",
        icon: MessageSquareText,
      },
      {
        number: "02",
        title: "المراجعة والتحقق",
        description:
          "نراجع المعلومات والمستندات والمتطلبات ذات الصلة.",
        icon: ClipboardCheck,
      },
      {
        number: "03",
        title: "تنسيق الفرص",
        description:
          "نأخذ فرص التوظيف المناسبة ومتطلبات أصحاب العمل بعين الاعتبار.",
        icon: Users,
      },
      {
        number: "04",
        title: "الخطوات التالية",
        description:
          "تتم مناقشة الإجراءات المناسبة بعد تأكيد الفرصة والمتطلبات.",
        icon: FileCheck2,
      },
    ],
    note:
      "تعتمد الإجراءات والأهلية والرسوم والجداول الزمنية على الفرصة والمتطلبات المعمول بها. التوظيف والموافقة على التأشيرة غير مضمونين.",
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const PublicProcess = () => {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";
  const data = isArabic ? processContent.ar : processContent.en;

  return (
    <section
      className={`public-process ${isArabic ? "process-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="public-process-container">

        <motion.div
          className="process-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="process-eyebrow">
            <span />
            {data.eyebrow}
          </span>

          <h2>{data.title}</h2>

          <p>{data.description}</p>
        </motion.div>

        <motion.div
          className="process-steps"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.16 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {data.steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.number}>
                <motion.article
                  className="process-step"
                  variants={stepVariants}
                  whileHover={{ y: -8 }}
                >
                  <div className="process-step-top">
                    <span className="process-step-number">
                      {step.number}
                    </span>

                    <span className="process-step-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </span>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="process-step-line" />
                </motion.article>

                {index !== data.steps.length - 1 && (
                  <div className="process-connector">
                    <ArrowDown size={18} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </motion.div>

        <motion.div
          className="process-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="process-note-icon">
            <FileCheck2 size={19} />
          </span>

          <p>{data.note}</p>
        </motion.div>

      </div>
    </section>
  );
};

export default PublicProcess;
