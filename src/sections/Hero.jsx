import heroFigure from "../assets/hero-figure.jpg";
import heroBg from "../assets/hero-bg.jpg";
import Button from "../components/Button.jsx";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero__overlay" />

      <div className="container hero__grid">
        <div className="hero__figure">
          <div className="hero__glow" />
          <img src={heroFigure} alt="Futuristic hackathon participant" width={768} height={1024} />
        </div>

        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            CODE THE
            <br />
            <span className="hero__title-outline">FUTURE</span>
          </h1>
          <p className="hero__tagline">Where Innovation Becomes Reality</p>
          <div className="hero__cta">
            <Button as="a" href="#register" variant="primary">Register Now</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
