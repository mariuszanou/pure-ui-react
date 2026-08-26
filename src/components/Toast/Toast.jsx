import { useEffect, useRef } from "react";

export function Toast({ title, message, type, duration, action, onDismiss }) {
  const timeoutRef = useRef(null);
  const startTimeRef = useRef(0);
  const remainingRef = useRef(duration);

  function startTimer() {
    // Non-finite or non-positive durations mean "don't auto-dismiss".
    // Without this guard, setTimeout coerces Infinity to ~0ms and the
    // toast would vanish almost immediately instead of staying put.
    if (!Number.isFinite(remainingRef.current) || remainingRef.current <= 0) {
      return;
    }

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
      role={type === "error" ? "alert" : "status"}
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
      onFocus={pauseTimer}
      onBlur={resumeTimer}
    >
      <div className="toast__body">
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
