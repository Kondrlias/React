import { useContext } from "react";
import { LanguageContext } from "./context/LanguageContext";
import { ThemeContext } from "./context/ThemeContext";
import { translations } from "./Translations";

const Header = () => {
  const { lang } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);
  const styles = {
    backgroundColor: theme === "light" ? "#eee" : "#333",
    color: theme === "light" ? "#000" : "#fff",
  };

  return (
    <>
      <h1 style={styles}>{translations[lang].welcome}</h1>
    </>
  );
};

export default Header;
