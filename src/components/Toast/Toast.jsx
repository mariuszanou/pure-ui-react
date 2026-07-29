import { useEffect, useRef } from "react";

export function Toast({ title, message, type, duration, action, onDismiss }) {
  const timeoutRef = useRef(null);
  const startTimeRef = useRef(0);
  const remainingRef = useRef(duration);

  // useEffect(() => {
  //   const timeout = setTimeout(onDismiss, duration);

  //   return () => clearTimeout(timeout);
  // }, [duration, onDismiss]);

  function startTimer() {
    startTimeRef.current = Date.now();

    timeoutRef.current = setTimeout(() => {
      onDismiss();
    }, remainingRef.current);
  }

  function pauseTimer() {
    clearTimeout(timeoutRef.current);

    const elapsed = Date.now() - startTimeRef.current;

    remainingRef.current -= elapsed;
  }

  function resumeTimer() {
    startTimer();
  }

  useEffect(() => {
    remainingRef.current = duration;

    startTimer();

    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, [duration]);

  return (
    <div
      className={`toast toast--${type}`}
      role="status"
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
    >
      <div className="toast__content">
        {title && <div className="toast__title">{title}</div>}

        <div className="toast__message">{message}</div>

        {action && (
          <button className="toast__action" onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>

      <button
        className="toast__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
