
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ShieldCheck, ArrowLeft } from "lucide-react";

import api from "../../services/api";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";

import "./Login.css";
import "./PasswordRecovery.css";

function ForgotPassword() {
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isArabic = language === "ar";

  const t = isArabic
    ? {
        title: "نسيت كلمة المرور؟",
        description: "أدخل بريد المسؤول المسجل لإرسال رابط إعادة تعيين كلمة المرور.",
        email: "البريد الإلكتروني",
        placeholder: "أدخل بريدك الإلكتروني",
        button: "إرسال رابط إعادة التعيين",
        loading: "جارٍ الإرسال...",
        back: "العودة إلى تسجيل الدخول",
        generic: "إذا كان البريد مرتبطاً بحساب مسؤول نشط، فسيتم إرسال رابط إعادة التعيين إليه.",
        error: "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.",
        secure: "إعادة تعيين آمنة لكلمة المرور"
      }
    : {
        title: "Forgot Password?",
        description: "Enter your registered admin email to receive a password reset link.",
        email: "Email Address",
        placeholder: "Enter your registered email",
        button: "Send Reset Link",
        loading: "Sending...",
        back: "Back to Sign In",
        generic: "If an active admin account matches that email, a password reset link will be sent.",
        error: "Unable to process your request. Please try again.",
        secure: "Secure password recovery"
      };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError(t.placeholder);
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim()
      });

      setMessage(response.data.message || t.generic);

    } catch (err) {
      setError(err.response?.data?.message || t.error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`login-page ${theme} recovery-page`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <header className="login-topbar">
        <div className="login-mini-brand">
          <span className="mini-brand-icon">H</span>
          <span>HADI-AL-RUHYA</span>
        </div>

        <Link to="/admin/login" className="recovery-top-link">
          <ArrowLeft size={16} />
          {t.back}
        </Link>
      </header>

      <main className="recovery-main">
        <section className="recovery-card">
          <div className="recovery-icon">
            <Mail size={25} />
          </div>

          <span className="login-eyebrow">
            ADMINISTRATION PORTAL
          </span>

          <h1>{t.title}</h1>
          <p className="recovery-description">{t.description}</p>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="recovery-email">{t.email}</label>

              <div className="login-input-wrapper">
                <Mail size={18} />

                <input
                  id="recovery-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.placeholder}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {message && (
              <div className="recovery-success" role="status">
                {message}
              </div>
            )}

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? t.loading : t.button}
            </button>
          </form>

          <Link to="/admin/login" className="recovery-back-link">
            <ArrowLeft size={16} />
            {t.back}
          </Link>

          <div className="login-security">
            <ShieldCheck size={17} />
            <span>{t.secure}</span>
          </div>
        </section>
      </main>

      <footer className="login-footer">
        © 2026 HADI-AL-RUHYA MANAGEMENT CONSULTANCY. All rights reserved.
      </footer>
    </div>
  );
}

export default ForgotPassword;
