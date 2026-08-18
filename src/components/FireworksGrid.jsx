import { fireworks } from '../data/fireworks';
import { useInView } from '../hooks/useInView';
import FireworkCard from './FireworkCard';
import './FireworksGrid.css';

export default function FireworksGrid() {
  const [ref, inView] = useInView();

  return (
    <section id="collection" className="collection" ref={ref}>
      <div className="container">
        <header className={`collection__header reveal ${inView ? 'visible' : ''}`}>
          <p className="eyebrow">Our Collection</p>
          <div className="divider-line" />
          <h2 className="section-heading">Crafted for the sky</h2>
          <p className="section-subheading">
            Explore our curated selection. Hover to witness each firework in its full glory.
          </p>
        </header>

        <div className={`collection__grid reveal ${inView ? 'visible reveal-delay-1' : ''}`}>
          {fireworks.map((item) => (
            <FireworkCard key={item.id} firework={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
