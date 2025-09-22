import React, { useState } from "react";

export const LanguageContext = React.createContext(null);

export const langs = {
  ru: "ru",
  en: "en",
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(langs.en);

  const toggleLanguage = () => {
    setLang((prevLang) => (prevLang === langs.en ? langs.ru : langs.en));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
