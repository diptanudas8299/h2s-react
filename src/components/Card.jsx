/** Reusable Card primitive. */
export default function Card({ children, soft = false, className = "", ...rest }) {
  const cls = `card ${soft ? "card--soft" : ""} ${className}`.trim();
  return <div className={cls} {...rest}>{children}</div>;
}
