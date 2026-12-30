import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  FileText,
  IndianRupee,
  PackageSearch,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { StoreGallerySlider } from '../components/StoreGallerySlider';
import { ProductSection } from '../components/ProductSection';
import './HomePage.css';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Licensed Pharmacy',
    desc: 'Govt. approved retail licence',
    to: '/licence',
  },
  {
    icon: Stethoscope,
    title: 'Expert Pharmacist',
    desc: 'Qualified guidance on every visit',
    to: '/pharmacist',
  },
  {
    icon: UserCheck,
    title: 'Genuine Medicines',
    desc: '100% authentic & batch-verified',
    to: '/stock',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    desc: 'Prompt assistance & refills',
    to: '/contact',
  },
];

const QUICK_ACCESS = [
  {
    icon: PackageSearch,
    title: 'Medicine Stock',
    desc: 'Check live availability by medicine, brand, or generic name.',
    to: '/stock',
  },
  {
    icon: IndianRupee,
    title: 'Hospital Price List',
    desc: 'Transparent PTR & PTC rates for clinics and hospitals.',
    to: '/price-list',
  },
  {
    icon: FileText,
    title: 'Pharmacist Details',
    desc: 'Meet our registered pharmacist and verify credentials.',
    to: '/pharmacist',
  },
];

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="hero-bg-photo"
          aria-hidden="true"
        />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-kicker">Licensed Retail Pharmacy • New Delhi</span>
            <h1 className="hero-title">
              Your Health,
              <br />
              Our Priority
            </h1>
            <p className="hero-subtitle">
              Quality Medicines. Expert Advice.
              <br />
              Better Health for a Healthier Life.
            </p>
            <div className="hero-actions">
              <Link to="/stock" className="btn btn-secondary hero-cta">
                Explore Medicine
                <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-outline hero-outline-btn">
                Visit Store
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-photo-frame">
              <img
                src="/images/hero-pharmacist.jpg"
                alt="Pharmacist at Aarogya Medical Store"
                className="hero-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Trust Strip */}
      <section className="trust-strip-wrap">
        <div className="container">
          <div className="card trust-strip">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} to={item.to} className="trust-item">
                  <div className="trust-icon-box">
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="trust-title">{item.title}</div>
                    <div className="trust-desc">{item.desc}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <h2 className="text-h2" style={{ color: 'var(--color-navy)' }}>
              Quick Access
            </h2>
            <p className="text-small" style={{ color: 'var(--color-text-muted)' }}>
              Direct links to our inventory, hospital pricing, and pharmacist credentials.
            </p>
          </div>

          <div className="quick-access-grid">
            {QUICK_ACCESS.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.title} to={card.to} className="card quick-card">
                  <div className="quick-card-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-h3 quick-card-title">{card.title}</h3>
                  <p className="text-small quick-card-desc">{card.desc}</p>
                  <span className="quick-card-link">
                    View details <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Section */}
      <ProductSection />

      {/* Store Perspectives Slider */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <h2 className="text-h2" style={{ color: 'var(--color-navy)' }}>
              Inside &amp; Outside Our Store
            </h2>
            <p className="text-small" style={{ color: 'var(--color-text-muted)' }}>
              Explore our storefront, dispensing counter, cold-chain storage, and pharmacist desk.
            </p>
          </div>
          <StoreGallerySlider />
        </div>
      </section>

      {/* About Aarogya Medical Store */}
      <section className="section-block about-section">
        <div className="container">
          <div className="card about-card">
            <div className="about-text">
              <h2 className="text-h2" style={{ color: 'var(--color-navy)' }}>
                About Aarogya Medical Store
              </h2>
              <p className="text-body" style={{ color: 'var(--color-text-muted)', marginTop: '12px' }}>
                A trusted medical store in New Delhi, dedicated to providing quality
                medicines and professional pharmacy services. Every prescription is
                dispensed under the supervision of a registered pharmacist with strict
                storage and batch-verification standards.
              </p>
              <div className="about-actions">
                <Link to="/licence" className="about-learn-more">
                  Learn More about our Licence &amp; Standards <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="about-visual" aria-label="Aarogya Medical Store interior">
              <img
                src="/images/store-shelves.jpg"
                alt="Organized medicine shelves and cold-chain storage inside Aarogya Medical Store"
                className="about-store-svg"
                style={{ aspectRatio: '16 / 10', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
