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
      className={`rui-toast rui-toast--${type}`}
      role="status"
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
    >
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
