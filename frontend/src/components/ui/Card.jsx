export default function Card({ className = "", children }) {
  return <section className={`surface-panel p-5 ${className}`.trim()}>{children}</section>;
}

