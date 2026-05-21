import astronaut from "../assets/astronaut.jpg";
import { BENEFITS_LEFT, BENEFITS_RIGHT } from "../data/content.js";

function BenefitCard({ title, body }) {
  return (
    <div className="card card--soft benefit-card">
      <h4 className="heading-md">{title}</h4>
      <p className="text-muted mt-4" style={{ fontSize: 14 }}>{body}</p>
    </div>
  );
}

export default function WhyParticipate() {
  return (
    <section className="section why">
      <div className="container">
        <p className="eyebrow">Why Participate?</p>

        <div className="why__layout">
          <div className="why__stack why__left">
            {BENEFITS_LEFT.map((b) => <BenefitCard key={b.title} {...b} />)}
          </div>

          {/* Astronaut + orbit animation */}
          <div className="astronaut" aria-hidden="true">
            <div className="astronaut__ring astronaut__ring--1" />
            <div className="astronaut__ring astronaut__ring--2" />
            <div className="astronaut__ring astronaut__ring--3" />
            <div className="astronaut__glow" />
            <div className="astronaut__orbit">
              <span className="astronaut__dot" />
            </div>
            <div className="astronaut__orbit astronaut__orbit--inner">
              <span className="astronaut__dot astronaut__dot--sm" />
            </div>
            <img className="astronaut__img" src={astronaut} alt="" width={1024} height={1024} loading="lazy" />
          </div>

          <div className="why__stack">
            {BENEFITS_RIGHT.map((b) => <BenefitCard key={b.title} {...b} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
