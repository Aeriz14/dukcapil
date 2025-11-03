import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ThemeProvider } from "./components/theme-provider"; // <-- 1. Impor

createRoot(document.getElementById("root")!).render(
  // 2. Bungkus <App /> dengan <ThemeProvider>
  <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
    <App />
  </ThemeProvider>
);