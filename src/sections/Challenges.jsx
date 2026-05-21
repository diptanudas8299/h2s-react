import { ArrowUpRight } from "lucide-react";
import { CHALLENGES } from "../data/content.js";

export default function Challenges() {
  return (
    <section id="challenges" className="section">
      <div className="container">
        <p className="eyebrow">Challenges</p>
        <ul className="challenges">
          {CHALLENGES.map((c, i) => (
            <li key={c.text} className="challenge">
              <span className="challenge__num">[ {String(i + 1).padStart(2, "0")}</span>
              <div className="challenge__img">
                <img src={c.img} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s" }} />
              </div>
              <p className="challenge__text">{c.text}</p>
              <ArrowUpRight size={20} className="challenge__arrow" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
