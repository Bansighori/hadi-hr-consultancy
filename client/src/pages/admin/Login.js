
import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Globe
} from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import { LanguageContext } from "../../context/LanguageContext";
import { ThemeContext } from "../../context/ThemeContext";

import "./Login.css";

const translations = {
  en: {
    brand: "HADI",
    brandSub: "HR CONSULTANCY",
    tagline: "YOUR SUCCESS • OUR PRIORITY",
    welcome: "Welcome Back",
    description: "Sign in to access your administration dashboard.",
    email: "Email Address",
    emailPlaceholder: "Enter your email address",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    remember: "Keep me signed in",
    button: "Sign In to Dashboard",
    signingIn: "Signing in...",
    secure: "Secure Admin Access",
    footer: "© 2026 HADI HR CONSULTANCY. All rights reserved.",
    emailRequired: "Please enter your email address.",
    passwordRequired: "Please enter your password.",
    forgotPassword: "Forgot password?"
  },
  ar: {
    brand: "هادي",
    brandSub: "للاستشارات الموارد البشرية",
    tagline: "نجاحكم • أولويتنا",
    welcome: "مرحباً بعودتك",
    description: "سجل الدخول للوصول إلى لوحة التحكم الإدارية.",
    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    password: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    remember: "تذكر تسجيل الدخول",
    button: "تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول...",
    secure: "دخول إداري آمن",
    footer: "© 2026 هادي للاستشارات. جميع الحقوق محفوظة.",
    emailRequired: "يرجى إدخال البريد الإلكتروني.",
    passwordRequired: "يرجى إدخال كلمة المرور.",
    forgotPassword: "نسيت كلمة المرور؟"
  }
};

function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const t = translations[language] || translations.en;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError(t.emailRequired);
      return;
    }

    if (!password) {
      setError(t.passwordRequired);
      return;
    }

    setLoading(true);

    const result = await login(email, password);

    setLoading(false);

    if (result.success) {
      navigate("/admin/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className={`login-page ${theme}`} dir={language === "ar" ? "rtl" : "ltr"}>

      <div className="login-topbar">
        <div className="login-mini-brand">
          <span className="mini-brand-icon">H</span>
          <span>HADI HR</span>
        </div>

        <div className="login-preferences">
          <button
            type="button"
            className="preference-button"
            onClick={toggleLanguage}
          >
            <Globe size={17} />
            {language === "en" ? "العربية" : "English"}
          </button>

          <button
            type="button"
            className="preference-button"
            onClick={toggleTheme}
          >
            {theme === "light" ? "☾" : "☀"}
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>

      <main className="login-main">

        <section className="login-brand-panel">
          <div className="brand-decoration decoration-one" />
          <div className="brand-decoration decoration-two" />

          <div className="brand-content">
            <div className="brand-emblem">H</div>

            <p className="brand-small">{t.brandSub}</p>

            <h1>{t.brand}</h1>

            <div className="brand-gold-line" />

            <p className="brand-tagline">{t.tagline}</p>

            <div className="brand-bottom">
              <ShieldCheck size={19} />
              <span>{t.secure}</span>
            </div>
          </div>
        </section>

        <section className="login-form-panel">

          <div className="login-card">

            <div className="login-heading">
              <span className="login-eyebrow">
                ADMINISTRATION PORTAL
              </span>

              <h2>{t.welcome}</h2>

              <p>{t.description}</p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="login-field">
                <label htmlFor="admin-email">{t.email}</label>

                <div className="login-input-wrapper">
                  <Mail size={19} />

                  <input
                    id="admin-email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="admin-password">{t.password}</label>

                <div className="login-input-wrapper">
                  <Lock size={19} />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }
                  </button>
                </div>
              </div>

              <div className="login-options">
  <label className="remember-label">
    <input
      type="checkbox"
      checked={rememberMe}
      onChange={(e) => setRememberMe(e.target.checked)}
    />
    <span>{t.remember}</span>
  </label>

  <Link
    to="/admin/forgot-password"
    className="forgot-password-link"
  >
    {t.forgotPassword}
  </Link>
</div>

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
                {loading ? t.signingIn : t.button}
                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            <div className="login-security">
              <ShieldCheck size={17} />
              <span>{t.secure}</span>
            </div>

          </div>

        </section>

      </main>

      <footer className="login-footer">
        {t.footer}
      </footer>

    </div>
  );
}

export default Login;
