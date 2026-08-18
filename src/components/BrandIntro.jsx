import { useInView } from '../hooks/useInView';
import './BrandIntro.css';

export default function BrandIntro() {
  const [ref, inView] = useInView();

  return (
    <section className="brand-intro" ref={ref}>
      <div className={`container brand-intro__inner reveal ${inView ? 'visible' : ''}`}>
        <p className="eyebrow">Our Philosophy</p>
        <div className="divider-line" />
        <h2 className="brand-intro__heading section-heading">
          Transforming celebrations into unforgettable experiences
        </h2>
        <p className="brand-intro__text">
          For over two decades, Agnivarna has curated the finest pyrotechnics for
          India&apos;s most cherished festivals and private celebrations. Every piece
          in our collection is selected for its craftsmanship, safety, and the
          sheer poetry of its light.
        </p>
      </div>
    </section>
  );
}
