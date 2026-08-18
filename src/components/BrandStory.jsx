import { useInView } from '../hooks/useInView';
import './BrandStory.css';
import brandStory from '../assets/brandstory.jpg';

export default function BrandStory() {
  const [ref, inView] = useInView();

  return (
    <section id="story" className="story" ref={ref}>
      <div className="container">
        <div className={`story__layout reveal ${inView ? 'visible' : ''}`}>

          <div className="story__media">
            <img
              src={brandStory}
              alt="Agnivarna fireworks display at a festive celebration"
              loading="lazy"
              decoding="async"
            />
            <div className="story__media-accent" aria-hidden="true" />
          </div>

          <div className="story__content">
            <p className="eyebrow">Our Story</p>

            <div className="divider-line" />

            <h2 className="section-heading">
              Born from celebration, refined by craft
            </h2>

            <p className="story__text">
              Agnivarna began in a small workshop in Sivakasi, where generations
              of artisans perfected the art of pyrotechnics. What started as a
              family tradition has evolved into a premium brand trusted by
              discerning celebrants across India.
            </p>

            <p className="story__text">
              We believe fireworks are not merely spectacle — they are emotion
              made visible. Each product in our showroom is hand-selected,
              rigorously tested, and presented with the care it deserves.
            </p>

            <ul className="story__values">
              <li>
                <strong>Safety First</strong>
                <span>Every product meets stringent quality standards</span>
              </li>

              <li>
                <strong>Artisan Heritage</strong>
                <span>Rooted in Sivakasi&apos;s centuries-old tradition</span>
              </li>

              <li>
                <strong>Curated Excellence</strong>
                <span>Only the finest pieces earn the Agnivarna name</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}