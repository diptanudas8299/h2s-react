import { useState } from "react";
import { SCHEDULE_EVENTS } from "../data/content.js";

export default function Schedule() {
  const [active, setActive] = useState(0);
  const total = SCHEDULE_EVENTS.length;
  const progress = ((active + 1) / total) * 100;
  const current = SCHEDULE_EVENTS[active];

  return (
    <section id="schedule" className="section">
      <div className="container">
        <p className="eyebrow">Hackathon Schedule</p>

        <div className="timeline">
          <div className="timeline__rail-wrap">
            <div className="timeline__rail" aria-hidden="true" />
            <div className="timeline__rail-fill" style={{ width: `${progress}%` }} aria-hidden="true" />

            <div className="timeline__steps">
              {SCHEDULE_EVENTS.map((e, i) => {
                const stateClass = i === active ? "is-active" : i < active ? "is-passed" : "";
                return (
                  <button
                    key={e.title}
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-label={`${e.title} – ${e.date}`}
                    aria-current={i === active}
                    className={`timeline__step ${stateClass}`}
                  >
                    <div className="timeline__step-title">{e.title}</div>
                    <div className="timeline__step-dot-wrap"><span className="timeline__dot" /></div>
                    <div className="timeline__step-date">{e.date}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <article className="timeline__card" key={active}>
            <p className="eyebrow" style={{ textAlign: "left" }}>Stage {active + 1} of {total}</p>
            <h3 className="heading-lg mt-4">{current.title}</h3>
            <p className="text-muted mt-4" style={{ fontSize: 14 }}>{current.date}</p>
            <p className="mt-4" style={{ lineHeight: 1.7 }}>{current.desc}</p>
          </article>

          <label className="sr-only" htmlFor="timeline-slider" style={{ position: "absolute", left: "-9999px" }}>
            Timeline position
          </label>
          <input
            id="timeline-slider"
            className="timeline__slider"
            type="range"
            min={0}
            max={total - 1}
            value={active}
            onChange={(e) => setActive(Number(e.target.value))}
          />
        </div>
      </div>
    </section>
  );
}
