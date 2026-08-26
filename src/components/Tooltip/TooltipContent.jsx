export function TooltipContent({ id, children }) {
  return (
    <div id={id} role="tooltip" className="tooltip">
      {children}
    </div>
  );
}
