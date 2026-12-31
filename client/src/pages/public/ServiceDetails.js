
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import PublicHeader from "../../components/public/PublicHeader";
import PublicFooter from "../../components/public/PublicFooter";
import api from "../../services/api";

import ManagementConsultant from "./service-details/ManagementConsultant";
import DirectEmploymentUAE from "./service-details/DirectEmploymentUAE";
import DirectEmploymentEurope from "./service-details/DirectEmploymentEurope";
import InternationalRecruitment from "./service-details/InternationalRecruitment";
import UAEVisitVisa from "./service-details/UAEVisitVisa";
import EuropeVisitVisa from "./service-details/EuropeVisitVisa";
import USAVisitVisa from "./service-details/USAVisitVisa";
import CanadaVisitVisa from "./service-details/CanadaVisitVisa";
import JapanVisitVisa from "./service-details/JapanVisitVisa";
import UKVisitVisa from "./service-details/UKVisitVisa";
import PROServices from "./service-details/PROServices";
import DocumentClearance from "./service-details/DocumentClearance";
import UAEFineClearance from "./service-details/UAEFineClearance";
import WhitePassportAssistance from "./service-details/WhitePassportAssistance";

import "./ServiceDetails.css";
import "react-phone-input-2/lib/style.css";

// Common form translations
const formContent = {
  en: {
    name: "Full name",
    email: "Email",
    country: "Country",
    phone: "Phone / WhatsApp",
    phoneHint: "Enter your phone number.",
    service: "Service interested in",
    message: "Message",

    namePlaceholder: "Enter your full name",
    emailPlaceholder: "Enter your email address",
    countryPlaceholder: "Select country",
    phonePlaceholder: "Enter your phone number",
    messagePlaceholder: "Tell us about your requirements...",

    submit: "Send message",
    submitting: "Sending...",

    success: "Your enquiry has been submitted successfully.",
    error: "Unable to submit your enquiry. Please try again.",
    required: "Please complete all required fields.",
    invalidEmail: "Please enter a valid email address.",

    back: "Back to all services"
  },

  ar: {
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    country: "الدولة",
    phone: "الهاتف / واتساب",
    phoneHint: "أدخل رقم هاتفك.",
    service: "الخدمة المطلوبة",
    message: "الرسالة",

    namePlaceholder: "أدخل اسمك الكامل",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    countryPlaceholder: "اختر الدولة",
    phonePlaceholder: "أدخل رقم هاتفك",
    messagePlaceholder: "أخبرنا عن متطلباتك...",

    submit: "إرسال الرسالة",
    submitting: "جارٍ الإرسال...",

    success: "تم إرسال استفسارك بنجاح.",
    error: "تعذر إرسال الاستفسار. يرجى المحاولة مرة أخرى.",
    required: "يرجى إكمال جميع الحقول المطلوبة.",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",

    back: "العودة إلى جميع الخدمات"
  }
};

// Convert database image path into a usable URL
export const getServiceImage = (imagePath) => {
  if (!imagePath) return "";

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  const apiUrl =
    process.env.REACT_APP_API_URL || "http://localhost:5000/api";

  const serverUrl = apiUrl.replace(/\/api\/?$/, "");

  return `${serverUrl}/${imagePath.replace(/^\/+/, "")}`;
};

const ServiceDetails = () => {
  const { id } = useParams();
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const t = isArabic ? formContent.ar : formContent.en;

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "United Arab Emirates",
    phone: "",
    message: ""
  });

  const [phoneCountry, setPhoneCountry] = useState("ae");

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch service from database
  useEffect(() => {
    let active = true;

    const loadService = async () => {
      try {
        setLoading(true);
        setPageError("");

        const response = await api.get("/services/public");

        const list = Array.isArray(response.data?.data)
          ? response.data.data
          : [];

        const selectedService = list.find(
          (item) => String(item.id) === String(id)
        );

        if (!active) return;

        if (!selectedService) {
          setService(null);

          setPageError(
            isArabic
              ? "الخدمة المطلوبة غير متاحة."
              : "The requested service could not be found."
          );
        } else {
          setService(selectedService);
        }
      } catch (error) {
        console.error(
          "Service details error:",
          error.response?.data || error.message
        );

        if (active) {
          setPageError(t.error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadService();

    return () => {
      active = false;
    };
  }, [id, isArabic, t.error]);

  // Normal input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setStatus({
      type: "",
      message: ""
    });
  };

  // Phone input changes
  const handlePhoneChange = (value, countryData) => {
    setFormData((previous) => ({
      ...previous,
      phone: value ? `+${value.replace(/\D/g, "")}` : ""
    }));

    if (countryData?.countryCode) {
      setPhoneCountry(countryData.countryCode.toLowerCase());
    }

    setStatus({
      type: "",
      message: ""
    });
  };

  // Submit employee enquiry
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || !service) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.country ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: t.required
      });

      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setStatus({
        type: "error",
        message: t.invalidEmail
      });

      return;
    }

    setIsSubmitting(true);

    setStatus({
      type: "",
      message: ""
    });

    try {
      const payload = {
        full_name: formData.name.trim(),
        email: formData.email.trim(),
        country: formData.country,
        calling_number: formData.phone || null,
        service: service.title,
        inquiry_type: "Contact",
        message: formData.message.trim()
      };

      const response = await api.post(
        "/employee-enquiries",
        payload
      );

      if (response.data.success) {
        setStatus({
          type: "success",
          message: t.success
        });

        setFormData({
          name: "",
          email: "",
          country: "United Arab Emirates",
          phone: "",
          message: ""
        });

        setPhoneCountry("ae");
      } else {
        setStatus({
          type: "error",
          message: response.data.message || t.error
        });
      }
    } catch (error) {
      console.error(
        "Service enquiry error:",
        error.response?.data || error.message
      );

      setStatus({
        type: "error",
        message: error.response?.data?.message || t.error
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="service-details-loading">
        <LoaderCircle
          className="service-loading-icon"
          size={32}
        />

        <p>
          {isArabic
            ? "جارٍ تحميل الخدمة..."
            : "Loading service..."}
        </p>
      </div>
    );
  }

  // Error screen
  if (pageError || !service) {
    return (
      <div className="service-details-page">
        <PublicHeader />

        <main className="service-details-message">
          <h2>{pageError}</h2>

          <Link to="/services" className="service-back-link">
            {t.back}
          </Link>
        </main>

        <PublicFooter />
      </div>
    );
  }

  const imageUrl = getServiceImage(service.image_path);

  // Identify service by database title
  const serviceTitle = (service.title || "").trim();

  const isUAEVisitVisa =
    /uae.*visit visa|visit visa.*uae/i.test(serviceTitle);

  const isUSAVisitVisa =
    /usa.*visit visa|visit visa.*usa/i.test(serviceTitle);

  const isCanadaVisitVisa =
    /canada.*visit visa|visit visa.*canada/i.test(serviceTitle);

  const isJapanVisitVisa =
  /japan.*visit visa|visit visa.*japan/i.test(serviceTitle);

  const isUKVisitVisa =
  /uk.*visit visa|visit visa.*uk|united kingdom.*visit visa/i.test(
    serviceTitle
  );
  const isPROServices = /pro services/i.test(serviceTitle);

  const isDocumentClearance =
  /document clearance/i.test(serviceTitle);

  const isUAEFineClearance =
  /uae fine clearance|fine clearance/i.test(serviceTitle);

  const isWhitePassportAssistance =
  /white passport assistance/i.test(serviceTitle);

  const isDirectEmployment =
    /direct employment in uae/i.test(serviceTitle);

  const isEuropeEmployment =
    /direct employment in europe/i.test(serviceTitle);

  const isInternationalRecruitment =
    /international recruitment/i.test(serviceTitle);

  const isEuropeVisitVisa =
    /europe.*schengen.*visit visa|europe.*visit visa|schengen.*visit visa/i.test(
      serviceTitle
    );

  // Common props for all service components
  const commonProps = {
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
    handleSubmit
  };

  return (
    <div className="service-details-page">
      <PublicHeader />

      <main dir={isArabic ? "rtl" : "ltr"}>

        {isEuropeVisitVisa ? (
          <EuropeVisitVisa {...commonProps} />

        ) : isUAEVisitVisa ? (
          <UAEVisitVisa {...commonProps} />

        ) : isJapanVisitVisa ? (
  <JapanVisitVisa {...commonProps} />
        ) : isUSAVisitVisa ? (
          <USAVisitVisa {...commonProps} />
        ):isUKVisitVisa ? (
  <UKVisitVisa {...commonProps} />
        ):isPROServices ? (
  <PROServices {...commonProps} />
        ):isDocumentClearance ? (
  <DocumentClearance {...commonProps} />
        ):isUAEFineClearance ? (
  <UAEFineClearance {...commonProps} />
        ):isWhitePassportAssistance ? (
  <WhitePassportAssistance {...commonProps} />


        ) : isCanadaVisitVisa ? (
          <CanadaVisitVisa {...commonProps} />

        ) : isInternationalRecruitment ? (
          <InternationalRecruitment {...commonProps} />

        ) : isEuropeEmployment ? (
          <DirectEmploymentEurope {...commonProps} />

        ) : isDirectEmployment ? (
          <DirectEmploymentUAE {...commonProps} />

        ) : (
          <ManagementConsultant {...commonProps} />
        )}

        

      </main>

      <PublicFooter />
    </div>
  );
};

export default ServiceDetails;
