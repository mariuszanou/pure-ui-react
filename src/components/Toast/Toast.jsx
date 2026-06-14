import { useEffect } from "react";

export function Toast({ title, message, type, duration, action, onDismiss }) {
  useEffect(() => {
    const timeout = setTimeout(onDismiss, duration);

    return () => clearTimeout(timeout);
  }, [duration, onDismiss]);

  return (
    <div className={`rui-toast rui-toast--${type}`} role="status">
      <div className="rui-toast__content">
        {title && <div className="rui-toast__title">{title}</div>}

        <div className="rui-toast__message">{message}</div>

        {action && (
          <button className="rui-toast__action" onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>

      <button
        className="rui-toast__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
