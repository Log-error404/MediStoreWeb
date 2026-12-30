import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './StoreGallerySlider.css';

interface StorePerspective {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

const PERSPECTIVES: StorePerspective[] = [
  {
    id: 'outside',
    tag: 'Outside View',
    title: 'Main Storefront — 123 Health Park',
    description:
      'Accessible ground-floor entrance in New Delhi with clear signage, wheelchair-friendly entry, and dedicated prescription pickup counter.',
    image: '/images/store-outside.jpg',
    alt: 'Aarogya Medical Store exterior storefront in New Delhi',
    objectPosition: 'center center',
  },
  {
    id: 'counter',
    tag: 'Inside Counter',
    title: 'Dispensing & Consultation Desk',
    description:
      'Organized front counter where prescriptions are verified, billed transparently, and explained clearly before you leave.',
    image: '/images/hero-pharmacist.jpg',
    alt: 'Pharmacist at the Aarogya Medical Store dispensing counter',
    objectPosition: 'center 25%',
  },
  {
    id: 'aisles',
    tag: 'Medicine Aisles & Cold-Chain',
    title: 'Batch-Verified Shelves & 2–8 °C Storage',
    description:
      'Well-lit, temperature-monitored aisles paired with medical-grade glass-door refrigerators for insulin, vaccines, and biologics.',
    image: '/images/store-shelves.jpg',
    alt: 'Clean pharmacy medicine shelves and refrigerated cold-chain storage',
    objectPosition: 'center center',
  },
  {
    id: 'pharmacist',
    tag: 'Pharmacist Desk',
    title: 'Supervised by Dr. Rohan Sharma',
    description:
      'Our registered pharmacist (PHARM/12345) is available throughout operating hours for dosage guidance and drug-interaction checks.',
    image: '/images/dr-rohan-sharma.jpg',
    alt: 'Dr. Rohan Sharma inside Aarogya Medical Store',
    objectPosition: 'center 20%',
  },
];

export const StoreGallerySlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PERSPECTIVES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + PERSPECTIVES.length) % PERSPECTIVES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % PERSPECTIVES.length);
  };

  const current = PERSPECTIVES[activeIndex];

  return (
    <div
      className="card gallery-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Main Viewport */}
      <div className="gallery-viewport">
        <div
          className="gallery-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {PERSPECTIVES.map((item) => (
            <div key={item.id} className="gallery-slide">
              <img
                src={item.image}
                alt={item.alt}
                className="gallery-img"
                style={{ objectPosition: item.objectPosition ?? 'center' }}
              />
            </div>
          ))}
        </div>

        <div className="gallery-gradient" aria-hidden="true" />

        {/* Caption */}
        <div className="gallery-caption">
          <span className="gallery-tag">{current.tag}</span>
          <h3 className="gallery-title">{current.title}</h3>
          <p className="gallery-desc">{current.description}</p>
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          className="gallery-arrow gallery-arrow-prev"
          onClick={goPrev}
          aria-label="Previous store view"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="gallery-arrow gallery-arrow-next"
          onClick={goNext}
          aria-label="Next store view"
        >
          <ChevronRight size={20} />
        </button>

        {/* Counter Pill */}
        <div className="gallery-counter tabular">
          {activeIndex + 1} / {PERSPECTIVES.length}
        </div>
      </div>

      {/* Perspective Thumbnail Strip */}
      <div className="gallery-thumbs" role="tablist" aria-label="Store perspectives">
        {PERSPECTIVES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`gallery-thumb-btn ${isActive ? 'gallery-thumb-active' : ''}`}
            >
              <img
                src={item.image}
                alt=""
                className="gallery-thumb-img"
                style={{ objectPosition: item.objectPosition ?? 'center' }}
              />
              <div className="gallery-thumb-text">
                <span className="gallery-thumb-tag">{item.tag}</span>
                <span className="gallery-thumb-name">{item.title}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
