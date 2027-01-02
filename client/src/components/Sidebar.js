
import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  UserCog,
  BarChart3,
  Settings,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  FileText
} from "lucide-react";

import { AuthContext } from "../context/AuthContext";
import { LanguageContext } from "../context/LanguageContext";

import "./Sidebar.css";

const translations = {
  en: {
    dashboard: "Dashboard",
    employee: "Employee Enquiries",
    employer: "Employer Enquiries",
    jobs: "Job Management",
    candidates: "Candidate Management",
    applications: "Applications",
    staff: "Staff",
    reports: "Reports",
    services: "Services",
    settings: "Admin Settings",
    logout: "Logout",
    collapse: "Collapse",
    expand: "Expand",
    view: "View Enquiries",
    add: "Add Enquiry",
    website: "Website Enquiries",
    personal: "Personal Enquiries",
    connected: "Connected Enquiries",
    all: "All Enquiries"
  },
  ar: {
    dashboard: "لوحة التحكم",
    employee: "استفسارات الموظفين",
    employer: "استفسارات أصحاب العمل",
    jobs: "إدارة الوظائف",
    candidates: "إدارة المرشحين",
    applications: "طلبات التوظيف",
    staff: "الموظفون",
    reports: "التقارير",
    services: "الخدمات",
    settings: "إعدادات المسؤول",
    logout: "تسجيل الخروج",
    collapse: "طي القائمة",
    expand: "توسيع القائمة",
    view: "عرض الاستفسارات",
    add: "إضافة استفسار",
    website: "استفسارات الموقع",
    personal: "استفسارات شخصية",
    connected: "الاستفسارات المتصلة",
    all: "جميع الاستفسارات"
  }
};

function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile
}) {
  const [employeeOpen, setEmployeeOpen] = useState(false);
  const [employerOpen, setEmployerOpen] = useState(false);

  const { admin, logout } = useContext(AuthContext);
  const { language } = useContext(LanguageContext);

  const navigate = useNavigate();
  const t = translations[language] || translations.en;

  const isArabic = language === "ar";

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
    onCloseMobile?.();
  };

  const closeMobile = () => {
    onCloseMobile?.();
  };

  const menuItems = [
    {
      title: t.jobs,
      path: "/admin/jobs",
      icon: BriefcaseBusiness
    },
    {
      title: t.candidates,
      path: "/admin/candidates",
      icon: Users
    },
    {
      title: t.applications,
      path: "/admin/applications",
      icon: FileText
    },
    {
      title: t.staff,
      path: "/admin/staff",
      icon: UserCog
    },
    {
      title: t.reports,
      path: "/admin/reports",
      icon: BarChart3
    },
    {
      title: t.services,
      path: "/admin/services",
      icon: Building2
    },
    {
      title: t.settings,
      path: "/admin/settings",
      icon: Settings
    }
  ];

  const enquiryMenus = [
    {
      title: t.employee,
      icon: Users,
      open: employeeOpen,
      toggle: () => setEmployeeOpen((previous) => !previous),
      items: [
        {
          title: t.view,
          path: "/admin/employee-enquiries",
          end: true
        },
        {
          title: t.add,
          path: "/admin/employee-enquiries/add"
        }
      ]
    },
    {
      title: t.employer,
      icon: Building2,
      open: employerOpen,
      toggle: () => setEmployerOpen((previous) => !previous),
      items: [
        {
          title: t.view,
          path: "/admin/employer-enquiries",
          end: true
        },
        {
          title: t.add,
          path: "/admin/employer-enquiries/add"
        }
      ]
    }
  ];

  return (
    <aside
      className={`admin-sidebar
        ${collapsed ? "sidebar-collapsed" : ""}
        ${mobileOpen ? "mobile-open" : ""}
      `}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* BRAND */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">
  <img
    src="/images/hadi-al-ruhya-logo.png"
    alt="HADI-AL-RUHYA Logo"
  />
</div>

        {!collapsed && (
          <div className="sidebar-brand-text">
            <h2>HADI-AL-RUHYA</h2>
            <span>MANAGEMENT CONSULTANCY</span>
          </div>
        )}
      </div>

      {/* NAVIGATION */}
      <div className="sidebar-navigation">
        <div className="sidebar-section-label">
          {!collapsed && "MAIN MENU"}
        </div>

        {/* DASHBOARD */}
        <NavLink
          to="/admin/dashboard"
          onClick={closeMobile}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
          title={collapsed ? t.dashboard : ""}
        >
          <LayoutDashboard size={18} />
          {!collapsed && <span>{t.dashboard}</span>}
        </NavLink>

        {/* ENQUIRY MENUS */}
        {enquiryMenus.map((menu) => {
          const Icon = menu.icon;

          return (
            <div className="sidebar-menu-group" key={menu.title}>
              <button
  type="button"
  className="sidebar-link sidebar-menu-button"
  onClick={() => {
    if (collapsed) {
      navigate(menu.items[0].path);
      closeMobile();
    } else {
      menu.toggle();
    }
  }}
  title={collapsed ? menu.title : ""}
  aria-label={menu.title}
>
                <Icon size={18} />

                {!collapsed && (
                  <>
                    <span>{menu.title}</span>

                    <ChevronDown
                      size={15}
                      className={menu.open ? "chevron-rotated" : ""}
                    />
                  </>
                )}
              </button>

              {!collapsed && menu.open && (
                <div className="sidebar-submenu">
                  {menu.items.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `sidebar-submenu-link ${
                          isActive ? "active" : ""
                        }`
                      }
                    >
                      <span className="submenu-dot" />
                      {item.title}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* MANAGEMENT */}
        <div className="sidebar-section-label">
          {!collapsed && "MANAGEMENT"}
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobile}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              title={collapsed ? item.title : ""}
            >
              <Icon size={18} />
              {!collapsed && <span>{item.title}</span>}
            </NavLink>
          );
        })}
      </div>

      {/* BOTTOM PROFILE AND BUTTONS */}
      <div className="sidebar-bottom">
        <div className="sidebar-admin-profile">
          <div className="admin-avatar">
            {admin?.name?.charAt(0)?.toUpperCase() || "H"}
          </div>

          {!collapsed && (
            <div className="admin-profile-details">
              <strong>HADI-AL-RUHYA CONSULTANCY</strong>
              <span>{admin?.email || "Administrator"}</span>
            </div>
          )}
        </div>

        <button
          type="button"
          className="sidebar-collapse-button"
          onClick={onToggleCollapse}
          title={collapsed ? t.expand : t.collapse}
          aria-label={collapsed ? t.expand : t.collapse}
        >
          {collapsed ? (
            <PanelLeftOpen size={17} />
          ) : (
            <PanelLeftClose size={17} />
          )}

          {!collapsed && <span>{t.collapse}</span>}
        </button>

        <button
          type="button"
          className="sidebar-logout-button"
          onClick={handleLogout}
        >
          <LogOut size={17} />
          {!collapsed && <span>{t.logout}</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
