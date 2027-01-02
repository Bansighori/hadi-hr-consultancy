
import React, { useContext, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Sun,
  Moon
} from "lucide-react";

import { LanguageContext } from "../../context/LanguageContext";
import { ThemeContext } from "../../context/ThemeContext";
import "./PublicHeader.css";

const translations = {
  en: {
  home: "Home",
  about: "About Us",
  services: "Services",
  sectors: "Sectors",
  careers: "Careers",
  contact: "Contact",
  employers: "For Employers",
  employees: "For Employees"
},
  ar: {
  home: "الرئيسية",
  about: "من نحن",
  services: "خدماتنا",
  sectors: "القطاعات",
  careers: "الوظائف",
  contact: "اتصل بنا",
  employers: "لأصحاب العمل",
  employees: "للباحثين عن عمل"
}
};

const navItems = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "sectors", path: "/sectors" },
  { key: "careers", path: "/careers" },
  { key: "contact", path: "/contact" }
];

const PublicHeader = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const t = translations[language] || translations.en;
  const isArabic = language === "ar";
  const isDark = theme === "dark";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      className={`public-header ${isArabic ? "header-arabic" : ""}`}
      initial={{ y: -35, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="public-header-container">

        <Link to="/" className="public-brand">
<img
  src="/images/hadi-al-ruhya-logo.png"
  alt="HADI-AL-RUHYA Management Consultancy"
  className="brand-logo"
/>

  <span className="brand-text">
    <strong>HADI-AL-RUHYA</strong>
    <small>MANAGEMENT CONSULTANCY</small>
  </span>
</Link>
        <nav className="public-nav">
          {navItems.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
            >
              <Link
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "public-nav-link active"
                    : "public-nav-link"
                }
              >
                {t[item.key]}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="public-header-actions">

          {/* Language Switch */}
          <button
            type="button"
            className="language-switch"
            onClick={toggleLanguage}
            aria-label="Change website language"
          >
            {isArabic ? "EN" : "عربي"}
          </button>

          {/* Theme Switch */}
          <button
            type="button"
            className="theme-switch"
            onClick={toggleTheme}
            aria-label="Toggle website theme"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {isDark ? <Sun size={19} /> : <Moon size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link
  to="/for-employees"
  className="employee-header-btn"
>
  <span>{t.employees}</span>
  <ArrowUpRight size={16} />
</Link>

<Link
  to="/for-employers"
  className="employer-header-btn"
>
  <span>{t.employers}</span>
  <ArrowUpRight size={16} />
</Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, x: isArabic ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  to={item.path}
                  className={
                    location.pathname === item.path
                      ? "mobile-nav-link active"
                      : "mobile-nav-link"
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {t[item.key]}
                  <ChevronDown size={15} />
                </Link>
              </motion.div>
            ))}

            <div className="mobile-header-actions">
              <button type="button" onClick={toggleLanguage}>
                {isArabic ? "English" : "العربية"}
              </button>

              <button type="button" onClick={toggleTheme}>
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
                {isDark ? "Light Mode" : "Dark Mode"}
              </button>
            </div>

            {/* Employees Button */}
<Link
  to="/for-employees"
  className="mobile-employee-link"
  onClick={() => setMenuOpen(false)}
>
  {t.employees}
  <ArrowUpRight size={16} />
</Link>

{/* Employers Button */}
<Link
  to="/for-employers"
  className="mobile-employer-link"
  onClick={() => setMenuOpen(false)}
>
  {t.employers}
  <ArrowUpRight size={16} />
</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default PublicHeader;
