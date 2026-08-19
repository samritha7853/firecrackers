import { useEffect, useRef } from 'react';
import { useInView } from '../hooks/useInView';
import './CinematicVideo.css';
import cinematicVideo from '../assets/Cinematic.mp4';

export default function CinematicVideo() {
  const videoRef = useRef(null);
  const [ref, inView] = useInView({ threshold: 0.3 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) {
      video.play().catch(() => { });
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <section
      className={`cinematic-video reveal ${inView ? 'visible' : ''}`}
      ref={ref}
      aria-label="Cinematic fireworks showcase"
    >
      <video
        ref={videoRef}
        className="cinematic-video__el"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src={cinematicVideo} type="video/mp4" />
      </video>

      <div className="cinematic-video__overlay" aria-hidden="true" />

      <div className="cinematic-video__caption container">
        <p className="cinematic-video__text">
          Every burst tells a story
        </p>
      </div>
    </section>
  );
}