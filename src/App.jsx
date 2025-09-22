import "./App.css";
import ControlsPanel from "./components/ControlsPanel";
import Header from "./components/Header";
import UserProfile from "./components/UserProfile";
import { LanguageProvider } from "./components/context/LanguageContext";
import { ThemeProvider } from "./components/context/ThemeContext";

function App() {
  return (
    <>
      <ThemeProvider>
        <LanguageProvider>
          <Header />
          <UserProfile />
          <ControlsPanel />
        </LanguageProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
