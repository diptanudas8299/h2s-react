/** Reusable section eyebrow + heading + optional description. */
export default function SectionHeader({ eyebrow, title, description, align = "center" }) {
  return (
    <header style={{ textAlign: align }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="heading-xl mt-4">{title}</h2>}
      {description && <p className="text-muted mt-6" style={{ maxWidth: 720, margin: "24px auto 0", lineHeight: 1.7 }}>{description}</p>}
    </header>
  );
}
