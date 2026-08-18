import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './FireworkCard.css';

export default function FireworkCard({ firework }) {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches);
  }, []);

  const activate = useCallback(() => {
    if (reducedMotion) return;
    setActive(true);
    const video = videoRef.current;
    if (video) {
      if (!videoLoaded) {
        video.load();
        setVideoLoaded(true);
      }
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }, [reducedMotion, videoLoaded]);

  const deactivate = useCallback(() => {
    setActive(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }, []);

  const handleTap = () => {
    if (!isTouch) return;
    if (active) {
      deactivate();
    } else {
      activate();
    }
  };

  return (
    <article
      className={`firework-card ${active ? 'firework-card--active' : ''}`}
      onMouseEnter={!isTouch ? activate : undefined}
      onMouseLeave={!isTouch ? deactivate : undefined}
      onClick={handleTap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (active) deactivate();
          else activate();
        }
      }}
      tabIndex={0}
      aria-label={`${firework.name}, ${firework.category}. ${active ? 'Playing preview' : 'Hover or tap to preview'}`}
    >
      <div className="firework-card__media">
        <img
          src={firework.thumbnail}
          alt={`${firework.name} — ${firework.category}`}
          className="firework-card__image"
          loading="lazy"
          decoding="async"
        />
        {!reducedMotion && (
          <video
            ref={videoRef}
            className="firework-card__video"
            muted
            loop
            playsInline
            preload="none"
            poster={firework.thumbnail}
            aria-hidden="true"
          >
            <source src={firework.video} type="video/mp4" />
          </video>
        )}
        <div className="firework-card__overlay">
          <span className="firework-card__category">{firework.category}</span>
        </div>
      </div>

      <div className="firework-card__info">
        <h3 className="firework-card__name">{firework.name}</h3>
        <p className="firework-card__desc">{firework.description}</p>
      </div>
    </article>
  );
}
