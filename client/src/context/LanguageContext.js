
import React, { createContext, useState, useEffect } from "react";

export const LanguageContext = createContext();

const getSavedLanguage = () => {
  try {
    const savedLanguage = localStorage.getItem("hadi-language");

    return savedLanguage === "ar" ? "ar" : "en";
  } catch (error) {
    return "en";
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(getSavedLanguage);

  useEffect(() => {
    document.documentElement.lang = language;

    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";

    try {
      localStorage.setItem("hadi-language", language);
    } catch (error) {
      console.error("Unable to save language preference.");
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((previous) =>
      previous === "en" ? "ar" : "en"
    );
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
