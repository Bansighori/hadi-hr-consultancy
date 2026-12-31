
import React, { useContext, useState } from "react";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

import { LanguageContext } from "../context/LanguageContext";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

import "./Header.css";

const translations = {
  en: {
    dashboard: "Dashboard",
    search: "Search anything...",
    english: "English",
    arabic: "العربية",
    notifications: "Notifications",
    noNotifications: "No new notifications",
    administrator: "Administrator"
  },
  ar: {
    dashboard: "لوحة التحكم",
    search: "ابحث عن أي شيء...",
    english: "English",
    arabic: "العربية",
    notifications: "الإشعارات",
    noNotifications: "لا توجد إشعارات جديدة",
    administrator: "المسؤول"
  }
};

function Header({ onMenuClick, pageTitle = "Dashboard" }) {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { admin } = useContext(AuthContext);

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const t = translations[language] || translations.en;

  return (
    <header
      className="admin-header"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="header-left">

        <button
          className="header-menu-button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={21} />
        </button>

        <div className="header-page-info">
          <span>{t.dashboard}</span>
          <h3>{pageTitle}</h3>
        </div>

        <div className="header-search">
          <Search size={17} />

          <input
            type="search"
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

      </div>

      <div className="header-right">

        <div className="header-notification-container">
          <button
            className="header-icon-button"
            onClick={() => setShowNotifications(!showNotifications)}
            title={t.notifications}
          >
            <Bell size={19} />
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-heading">
                <strong>{t.notifications}</strong>

                <button
                  onClick={() => setShowNotifications(false)}
                  aria-label="Close notifications"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="notification-empty">
                <Bell size={25} />
                <p>{t.noNotifications}</p>
              </div>
            </div>
          )}
        </div>

        <button
          className={`header-language-button ${language === "en" ? "selected" : ""}`}
          onClick={() => language !== "en" && toggleLanguage()}
        >
          {t.english}
        </button>

        <button
          className={`header-language-button ${language === "ar" ? "selected" : ""}`}
          onClick={() => language !== "ar" && toggleLanguage()}
        >
          {t.arabic}
        </button>

        <div className="header-divider" />

        <button
          className="header-icon-button"
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          {theme === "light" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        <div className="header-admin">
          <div className="header-admin-avatar">
            {admin?.name?.charAt(0)?.toUpperCase() || "H"}
          </div>

          <div className="header-admin-info">
            <strong>{admin?.name || "HADI Admin"}</strong>
            <span>{t.administrator}</span>
          </div>

          <ChevronDown size={15} />
        </div>

      </div>
    </header>
  );
}

export default Header;
