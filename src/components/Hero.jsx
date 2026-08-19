import './Hero.css';
import heroVideo from '../assets/Vid8.opt.mp4';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Hero">
      <div className="hero__media">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="hero__content container">
        <p className="hero__eyebrow eyebrow reveal visible">
          Premium Pyrotechnics
        </p>

        <h1 className="hero__title reveal visible reveal-delay-1">
          Agnivarna
        </h1>

        <p className="hero__tagline reveal visible reveal-delay-2">
          Where Celebrations Ascend
        </p>

        <p className="hero__desc reveal visible reveal-delay-2">
          Crafted for those who believe every moment of light deserves to be
          extraordinary.
        </p>

        <div className="hero__actions reveal visible reveal-delay-3">
          <a href="#collection" className="btn btn-primary">
            Explore Our Collection
          </a>

          <a href="#story" className="btn btn-secondary">
            Discover Our Story
          </a>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}