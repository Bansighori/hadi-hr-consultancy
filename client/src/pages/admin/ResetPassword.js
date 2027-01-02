
import React, { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Lock, ShieldCheck, ArrowLeft } from "lucide-react";

import api from "../../services/api";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";

import "./Login.css";
import "./PasswordRecovery.css";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(
    token ? "" : "Invalid or missing reset link."
  );
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const isArabic = language === "ar";

  const t = isArabic
    ? {
        title: "إنشاء كلمة مرور جديدة",
        description: "أدخل كلمة المرور الجديدة وأكدها.",
        password: "كلمة المرور الجديدة",
        confirm: "تأكيد كلمة المرور",
        button: "تحديث كلمة المرور",
        loading: "جارٍ التحديث...",
        back: "العودة إلى تسجيل الدخول",
        success: "تم تحديث كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.",
        mismatch: "كلمتا المرور غير متطابقتين.",
        secure: "إعادة تعيين آمنة لكلمة المرور",
        weak: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
      }
    : {
        title: "Create New Password",
        description: "Enter your new password and confirm it below.",
        password: "New Password",
        confirm: "Confirm New Password",
        button: "Update Password",
        loading: "Updating...",
        back: "Back to Sign In",
        success: "Your password has been reset successfully. You can now sign in.",
        mismatch: "Passwords do not match.",
        secure: "Secure password recovery",
        weak: "Password must contain at least 6 characters.",
      };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!token) {
      setError("Invalid or missing reset link.");
      return;
    }

    if (newPassword.length < 6) {
  setError(t.weak);
  return;
}

    if (newPassword !== confirmPassword) {
      setError(t.mismatch);
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/reset-password", {
        token,
        newPassword,
        confirmPassword
      });

      setMessage(response.data.message || t.success);
      setCompleted(true);
      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "This reset link is invalid or expired."
      );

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
            <Lock size={25} />
          </div>

          <span className="login-eyebrow">
            ADMINISTRATION PORTAL
          </span>

          <h1>{t.title}</h1>
          <p className="recovery-description">{t.description}</p>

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

          {!completed && token && (
            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="new-password">{t.password}</label>

                <div className="login-input-wrapper">
                  <Lock size={18} />

                  <input
                    id="new-password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="confirm-password">{t.confirm}</label>

                <div className="login-input-wrapper">
                  <Lock size={18} />

                  <input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? t.loading : t.button}
              </button>
            </form>
          )}

          {(completed || !token) && (
            <Link to="/admin/login" className="login-submit recovery-login-button">
              {t.back}
            </Link>
          )}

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

export default ResetPassword;
