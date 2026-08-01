export function TooltipContent({ id, children }) {
  return (
    <div id={id} role="tooltip" className="rui-tooltip">
      {children}
    </div>
  );
}
