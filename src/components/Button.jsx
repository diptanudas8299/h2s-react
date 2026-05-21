/**
 * Reusable Button component.
 * Props:
 *  - variant: "primary" | "ghost"
 *  - as: render-as element (default "button"); use "a" for links
 *  - ...rest: forwarded native props
 */
export default function Button({ variant = "primary", as = "button", className = "", children, ...rest }) {
  const Tag = as;
  const cls = `btn btn--${variant} ${className}`.trim();
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  );
}
