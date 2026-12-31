
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Globe2,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import api from "../../services/api";
import "./PublicFooter.css";

const footerContent = {
  en: {
    tagline: "YOUR SUCCESS • OUR PRIORITY",
    description:
      "Connecting people with opportunities and helping businesses navigate their recruitment needs through professional guidance and support.",
    explore: "EXPLORE",
    opportunities: "OPPORTUNITIES",
    home: "Home",
    about: "About Us",
    services: "Our Services",
    sectors: "Industries",
    contact: "Contact Us",
    careers: "Explore Careers",
    employees: "For Job Seekers",
    employers: "For Employers",
    visit: "Visit Us",
    contactTitle: "Let's Start a Conversation",
    contactDescription:
      "Have a question or recruitment requirement? Get in touch with our team.",
    contactButton: "Contact Us",
    contactDetails: "CONTACT INFORMATION",
    email: "Email",
    phone: "Phone / WhatsApp",
    address: "Address",
    map: "View Location on Google Maps",
    privacy: "Privacy Policy",
terms: "Terms & Conditions",
    copyright: "All rights reserved.",
    disclaimer:
      "Employment opportunities, eligibility, fees and visa approval are subject to applicable requirements. Employment and visa approval are not guaranteed.",
    backTop: "Back to top"
  },

  ar: {
    tagline: "نجاحكم • أولويتنا",
    description:
      "نربط الأشخاص بالفرص ونساعد الشركات على تلبية احتياجات التوظيف من خلال التوجيه والدعم المهني.",
    explore: "استكشف",
    opportunities: "الفرص",
    home: "الرئيسية",
    about: "من نحن",
    services: "خدماتنا",
    sectors: "القطاعات",
    contact: "اتصل بنا",
    careers: "استكشف الوظائف",
    employees: "للباحثين عن عمل",
    employers: "لأصحاب العمل",
    visit: "زرنا",
    contactTitle: "لنبدأ محادثة",
    contactDescription:
      "هل لديك سؤال أو متطلبات توظيف؟ تواصل مع فريقنا.",
    contactButton: "اتصل بنا",
    contactDetails: "معلومات الاتصال",
    email: "البريد الإلكتروني",
    phone: "الهاتف / واتساب",
    address: "العنوان",
    map: "عرض الموقع على خرائط جوجل",
    privacy: "سياسة الخصوصية",
terms: "الشروط والأحكام",
    copyright: "جميع الحقوق محفوظة.",
    disclaimer:
      "تخضع فرص العمل والأهلية والرسوم والموافقة على التأشيرة للمتطلبات المعمول بها. التوظيف والموافقة على التأشيرة غير مضمونين.",
    backTop: "العودة للأعلى"
  }
};

const PublicFooter = () => {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const data = isArabic ? footerContent.ar : footerContent.en;


  const currentYear = new Date().getFullYear();

  const [company, setCompany] = useState(null);
  const [numbers, setNumbers] = useState([]);
    const companyEmail = company?.email || "info@hadiconsultancy.com";

const emailHref = `mailto:${companyEmail}?subject=${encodeURIComponent(
  "Enquiry - HADI HR CONSULTANCY"
)}&body=${encodeURIComponent(
  "Hello HADI HR CONSULTANCY,\n\nI would like to enquire about your services.\n\nThank you."
)}`;

  useEffect(() => {
    let mounted = true;

    const loadFooterDetails = async () => {
      try {
        const [companyResponse, numbersResponse] = await Promise.all([
          api.get("/company-settings/public"),
          api.get("/company-settings/whatsapp-numbers/public")
        ]);

        if (!mounted) return;

        setCompany(companyResponse.data.data || null);
        setNumbers(numbersResponse.data.data || []);
      } catch (error) {
        console.error(
          "Footer contact details error:",
          error.response?.data || error.message
        );
      }
    };

    loadFooterDetails();

    return () => {
      mounted = false;
    };
  }, []);

  const quickLinks = [
    { label: data.home, path: "/" },
    { label: data.about, path: "/about" },
    { label: data.services, path: "/services" },
    { label: data.sectors, path: "/sectors" },
    { label: data.contact, path: "/contact" }
  ];

  const opportunityLinks = [
    {
      label: data.careers,
      path: "/careers",
      icon: BriefcaseBusiness
    },
    {
      label: data.employees,
      path: "/for-employees",
      icon: BriefcaseBusiness
    },
    {
      label: data.employers,
      path: "/for-employers",
      icon: Building2
    },
    {
      label: data.visit,
      path: "/visit-us",
      icon: Globe2
    }
  ];

  const address = isArabic
    ? company?.address_ar || company?.address_en
    : company?.address_en || company?.address_ar;



  return (
    <footer
      className={`public-footer ${isArabic ? "footer-rtl" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="public-footer-main">
        <div className="public-footer-container">

          <div className="footer-top">

            {/* BRAND */}
            <div className="footer-brand">
              <Link to="/" className="footer-brand-logo">
                <span className="footer-brand-mark">H</span>

                <span className="footer-brand-name">
                  HADI
                  <small>HR CONSULTANCY</small>
                </span>
              </Link>

              <span className="footer-tagline">
                {data.tagline}
              </span>

              <p>{data.description}</p>
              <div className="footer-social-links">
  <a
    href="https://www.instagram.com/hadiconsultancy.uae/"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-social-icon instagram"
    aria-label="Instagram"
  >
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/>
    </svg>
  </a>

  <a
    href="https://www.facebook.com/profile.php?id=61596600253336"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-social-icon facebook"
    aria-label="Facebook"
  >
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z"/>
    </svg>
  </a>
</div>
            </div>
            

            {/* QUICK LINKS */}
            <div className="footer-links-column">
              <h4>{data.explore}</h4>

              {quickLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  {link.label}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>

            {/* OPPORTUNITIES */}
            <div className="footer-links-column">
              <h4>{data.opportunities}</h4>

              {opportunityLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <Link key={link.path} to={link.path}>
                    <Icon size={14} />
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* CONTACT CTA */}
            <div className="footer-contact">
              <span className="footer-contact-icon">
                <Mail size={22} />
              </span>

              <h4>{data.contactTitle}</h4>

              <p>{data.contactDescription}</p>

              <Link
                to="/contact"
                className="footer-contact-button"
              >
                {data.contactButton}
                <ArrowUpRight size={16} />
              </Link>
            </div>

          </div>

          {/* DYNAMIC COMPANY CONTACT DETAILS */}
          <div className="footer-company-details">

            <h4>{data.contactDetails}</h4>

            <div className="footer-company-details-grid">

              {/* EMAIL */}
              {companyEmail && (
  <div className="footer-company-detail">
    <Mail size={17} />
    <div>
      <strong>{data.email}</strong>
      <a href={emailHref}>
        {companyEmail}
      </a>
    </div>
  </div>
)}

              {/* PHONE NUMBERS */}
              {numbers.length > 0 && (
                <div className="footer-company-detail">
                  <Phone size={17} />
                  <div>
                    <strong>{data.phone}</strong>

                    {numbers.map((item) => (
                      <a
                        key={item.id}
                        href={`tel:${item.phone_number.replace(/[^\d+]/g, "")}`}
                      >
                        {item.country}: {item.phone_number}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* ADDRESS */}
              {address && (
                <div className="footer-company-detail">
                  <MapPin size={17} />
                  <div>
                    <strong>{data.address}</strong>
                    <p>{address}</p>

                    {company?.google_maps_url && (
                      <a
                        href={company.google_maps_url.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {data.map}
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              

            </div>
          </div>

          {/* BOTTOM */}
          {/* BOTTOM */}
<div className="footer-bottom">

  <p className="footer-copyright">
    © {currentYear} HADI HR CONSULTANCY. {data.copyright}
  </p>

  <div className="footer-legal-links">
    <Link to="/privacy-policy">
      {data.privacy}
    </Link>

    <Link to="/terms-and-conditions">
      {data.terms}
    </Link>
  </div>

  <a href="#top" className="footer-back-top">
    {data.backTop}
    <ArrowUpRight size={15} />
  </a>

</div>

          <p className="footer-disclaimer">
            {data.disclaimer}
          </p>

        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
