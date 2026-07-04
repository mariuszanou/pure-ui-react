import { Toast } from "./Toast.jsx";

export function ToastViewport({ toasts, placement, onDismiss }) {
  return (
    <div className={`rui-toast-viewport rui-toast-viewport--${placement}`}>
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
