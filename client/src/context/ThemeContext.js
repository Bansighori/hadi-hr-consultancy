
import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

const getSavedTheme = () => {
  try {
    const savedTheme = localStorage.getItem("hadi-theme");

    return savedTheme === "dark" ? "dark" : "light";
  } catch (error) {
    return "light";
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem("hadi-theme", theme);
    } catch (error) {
      console.error("Unable to save theme preference.");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
