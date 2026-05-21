import { REWARDS } from "../data/content.js";

export default function Rewards() {
  return (
    <section id="rewards" className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <p className="eyebrow">Rewards and Benefits</p>
        <div className="group-grid mt-10" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {REWARDS.map((r) => (
            <div key={r.title} className="card card--soft" style={{ textAlign: "left" }}>
              <h4 className="heading-md">{r.title}</h4>
              <p className="text-muted mt-4" style={{ fontSize: 14 }}>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
