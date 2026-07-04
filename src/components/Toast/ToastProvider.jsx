import { createContext, useCallback, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { ToastViewport } from "./ToastViewport.jsx";

const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children, placement = "top-right" }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    ({
      title = "",
      message = "",
      type = "info",
      duration = 4000,
      action = null,
    }) => {
      const id = ++idCounter;

      setToasts((current) => [
        ...current,
        {
          id,
          title,
          message,
          type,
          duration,
          action,
        },
      ]);

      return id;
    },
    [],
  );

  const api = {
    show(config) {
      return addToast({
        type: "info",
        duration: 4000,
        ...config,
      });
    },
  };

  return (
    <ToastContext.Provider value={api}>
      {children}

      {createPortal(
        <ToastViewport
          toasts={toasts}
          placement={placement}
          onDismiss={removeToast}
        />,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}
