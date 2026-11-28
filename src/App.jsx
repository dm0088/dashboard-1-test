
import { useEffect, useState } from "react";
import { WidgetContextProvider } from "./context/WidgetContext";

import Widgets from "./components/Widget/Widget";
import Navigation from "./components/Navigation/Navigation";

import clsx from "clsx";
import "./App.css";

function App() {
  return (
    <WidgetContextProvider>
      <AppContent />
    </WidgetContextProvider>
  );
}

function AppContent() {
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <div className={clsx("app", !navOpen && "nav-closed")}>
      <Navigation
        open={navOpen}
        onToggle={() => setNavOpen((o) => !o)}
        onThemeToggle={toggleTheme}
      />

      <div className="main">
        <Widgets/>
      </div>
    </div>
  );
}

export default App;
