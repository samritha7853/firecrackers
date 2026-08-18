import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import FireworksGrid from './components/FireworksGrid';
import CinematicVideo from './components/CinematicVideo';
import BrandStory from './components/BrandStory';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandIntro />
        <FireworksGrid />
        <CinematicVideo />
        <BrandStory />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
