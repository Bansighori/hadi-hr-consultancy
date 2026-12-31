
import React, { useState, useContext } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { LanguageContext } from "../context/LanguageContext";

import "./AdminLayout.css";

function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  return (
    <div
      className={`admin-layout ${
        sidebarCollapsed ? "sidebar-is-collapsed" : ""
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() =>
          setSidebarCollapsed((previous) => !previous)
        }
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {mobileMenuOpen && (
        <div
          className="admin-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className="admin-main-area">
        <Header
          onMenuClick={() => setMobileMenuOpen((previous) => !previous)}
        />

        <main className="admin-content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
