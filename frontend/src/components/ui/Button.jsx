export default function Button({ children, variant = "primary", className = "", ...props }) {
  const baseClass = variant === "secondary" ? "btn-secondary" : "btn-primary";
  return (
    <button type="button" className={`${baseClass} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

