import { Toast } from "./Toast.jsx";

export function ToastViewport({ toasts, placement, onDismiss }) {
  return (
    <div className={`toast-viewport toast-viewport--${placement}`}>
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
