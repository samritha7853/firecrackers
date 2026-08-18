import { galleryImages } from '../data/gallery';
import { useInView } from '../hooks/useInView';
import './Gallery.css';

export default function Gallery() {
  const [ref, inView] = useInView();

  return (
    <section id="gallery" className="gallery" ref={ref}>
      <div className="container">
        <header className={`gallery__header reveal ${inView ? 'visible' : ''}`}>
          <p className="eyebrow">Gallery</p>
          <div className="divider-line" />
          <h2 className="section-heading">Moments of light</h2>
          <p className="section-subheading">
            A glimpse into the celebrations our fireworks have illuminated.
          </p>
        </header>

        <div className={`gallery__grid reveal ${inView ? 'visible reveal-delay-1' : ''}`}>
          {galleryImages.map((img) => (
            <figure
              key={img.id}
              className={`gallery__item gallery__item--${img.span}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
              <figcaption className="gallery__caption" aria-hidden="true">
                <span />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
