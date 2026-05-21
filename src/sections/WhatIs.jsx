import { useMemo } from "react";
import Button from "../components/Button.jsx";
import ImageFrame from "../components/ImageFrame.jsx";
import useCountdown from "../hooks/useCountdown.js";
import { GALLERY } from "../data/content.js";

export default function WhatIs() {
  const target = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 16);
    return d;
  }, []);
  const { d, h, m, s } = useCountdown(target);
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="section">
      <div className="container whatis">
        <div>
          <h2 className="heading-xl">What is the<br />Hackathon?</h2>
          <p className="text-muted mt-6" style={{ lineHeight: 1.7 }}>
            The Innovation Hackathon is a flagship event crafted to uncover pioneering ideas in science,
            technology, and system design. As technological advancements accelerate globally, this
            initiative aims to bridge academic knowledge with practical implementation.
          </p>
          <p className="text-muted mt-4" style={{ lineHeight: 1.7 }}>
            Participants will work on challenge statements designed by leading R&D units, applying
            theoretical expertise to build innovative prototypes and solutions with potential real-world
            application.
          </p>

          <div className="mt-10">
            <p className="text-muted" style={{ fontSize: 14, marginBottom: 12 }}>Submission Closing in:</p>
            <div className="countdown-row">
              <div className="countdown" aria-live="polite">
                {pad(d)}d {pad(h)}h {pad(m)}m {pad(s)}s
              </div>
              <Button as="a" href="#register" variant="primary">Register Now</Button>
            </div>
          </div>
        </div>

        <div className="whatis__images">
          {GALLERY.map((src, i) => (
            <ImageFrame key={src} src={src} alt={`Hackathon moment ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
