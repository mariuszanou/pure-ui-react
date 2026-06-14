import { Toast } from "./Toast.jsx";

export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="rui-toast-viewport">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onDismiss={() => onDismiss(toast.id)}
        />
      ))}
    </div>
  );
}
