import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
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

  const show = useCallback(
    (config) =>
      addToast({
        type: "info",
        duration: 4000,
        ...config,
      }),
    [addToast],
  );

  // Memoized so useToast() consumers only re-render when `show` itself
  // changes (never, in practice) — not on every add/remove in the
  // toast list.
  const api = useMemo(() => ({ show }), [show]);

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
