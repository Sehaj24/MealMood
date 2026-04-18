import "../styles/globals.css";
import { useState, useEffect } from "react";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return <Component {...pageProps} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />;
}