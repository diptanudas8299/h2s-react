import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "../data/content.js";

export default function Faqs() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className="section">
      <div className="container" style={{ maxWidth: 800 }}>
        <p className="eyebrow">Frequently Asked Questions</p>
        <ul className="faqs">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-btn-${i}`;
            return (
              <li key={f.q} className="faq">
                <button
                  id={btnId}
                  type="button"
                  className="faq__btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq__q">{f.q}</span>
                  <span className="faq__icon">{isOpen ? <Minus size={20} /> : <Plus size={20} />}</span>
                </button>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={btnId} className="faq__a">
                    {f.a}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
