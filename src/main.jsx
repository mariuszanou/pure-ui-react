import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

import { ToastProvider } from "./components/Toast/ToastProvider.jsx";

import "./styles/reset.css";
import "./styles/buttons.css";
import "./styles/index.css";

import "./components/Modal/modal.css";
import "./components/Toast/toast.css";
import "./components/Accordion/accordion.css";
import "./components/Overlay/overlay.css";
import "./components/Tooltip/tooltip.css";
import "./components/Dropdown/dropdown.css";
import "./components/Tabs/tabs.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
