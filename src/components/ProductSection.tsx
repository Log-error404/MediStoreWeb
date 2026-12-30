import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATALOG, type MedicineProduct } from '../data/pharmacyData';
import { StatusBadge } from './StatusBadge';
import './ProductSection.css';

const CATEGORIES = [
  'All',
  'Tablets & Capsules',
  'Syrups & Liquids',
  'Inhalers & Devices',
  'Supplements',
] as const;

const ProductIllustration: React.FC<{ product: MedicineProduct }> = ({ product }) => {
  const { form, accentColor } = product;

  if (form === 'bottle') {
    return (
      <svg viewBox="0 0 160 110" fill="none" className="product-svg" aria-hidden="true">
        <rect x="64" y="12" width="32" height="12" rx="3" fill="#15365C" />
        <rect x="68" y="24" width="24" height="8" fill="#CBD5E1" />
        <path
          d="M54 40C54 34 62 32 68 32H92C98 32 106 34 106 40V92C106 96.4 102.4 100 98 100H62C57.6 100 54 96.4 54 92V40Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <rect x="55" y="48" width="50" height="36" fill={accentColor} opacity="0.14" />
        <rect x="55" y="48" width="50" height="9" fill={accentColor} />
        <rect x="63" y="64" width="34" height="4" rx="2" fill="#15365C" opacity="0.65" />
        <rect x="63" y="72" width="24" height="4" rx="2" fill="#64748B" opacity="0.55" />
      </svg>
    );
  }

  if (form === 'inhaler') {
    return (
      <svg viewBox="0 0 160 110" fill="none" className="product-svg" aria-hidden="true">
        <rect x="66" y="14" width="24" height="22" rx="4" fill="#CBD5E1" />
        <path
          d="M62 30H94V72C94 78 90 82 84 82H62V30Z"
          fill={accentColor}
          opacity="0.9"
        />
        <path
          d="M62 68H108C111 68 114 71 114 74V88C114 91 111 94 108 94H62C57 94 54 90 54 85V76C54 71 57 68 62 68Z"
          fill="#FFFFFF"
          stroke={accentColor}
          strokeWidth="2.5"
        />
        <rect x="108" y="72" width="10" height="18" rx="2" fill="#E2E8F0" />
      </svg>
    );
  }

  if (form === 'vial') {
    return (
      <svg viewBox="0 0 160 110" fill="none" className="product-svg" aria-hidden="true">
        <rect x="30" y="42" width="92" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="44" y="42" width="44" height="26" fill={accentColor} opacity="0.16" />
        <rect x="122" y="47" width="14" height="16" rx="2" fill={accentColor} />
        <rect x="20" y="49" width="10" height="12" rx="2" fill="#15365C" />
        <line x1="56" y1="44" x2="56" y2="52" stroke="#15365C" strokeWidth="1.5" />
        <line x1="66" y1="44" x2="66" y2="50" stroke="#15365C" strokeWidth="1.5" />
        <line x1="76" y1="44" x2="76" y2="52" stroke="#15365C" strokeWidth="1.5" />
      </svg>
    );
  }

  if (form === 'capsule-pack') {
    return (
      <svg viewBox="0 0 160 110" fill="none" className="product-svg" aria-hidden="true">
        <rect x="34" y="20" width="92" height="70" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="34" y="20" width="92" height="14" rx="4" fill={accentColor} />
        <rect x="48" y="44" width="24" height="12" rx="6" fill={accentColor} opacity="0.85" />
        <rect x="88" y="44" width="24" height="12" rx="6" fill={accentColor} opacity="0.85" />
        <rect x="48" y="66" width="24" height="12" rx="6" fill={accentColor} opacity="0.85" />
        <rect x="88" y="66" width="24" height="12" rx="6" fill={accentColor} opacity="0.85" />
      </svg>
    );
  }

  // Default: Blister Strip
  return (
    <svg viewBox="0 0 160 110" fill="none" className="product-svg" aria-hidden="true">
      <rect x="36" y="18" width="88" height="74" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
      <rect x="36" y="18" width="88" height="12" rx="4" fill={accentColor} />
      {[48, 70, 92, 112].map((cx) => (
        <React.Fragment key={cx}>
          <circle cx={cx} cy="48" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx={cx} cy="72" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        </React.Fragment>
      ))}
    </svg>
  );
};

export const ProductSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter((item) => item.category === selectedCategory);

  return (
    <section className="section-block" id="products">
      <div className="container">
        <div className="product-section-header">
          <div>
            <h2 className="text-h2" style={{ color: 'var(--color-navy)' }}>
              Product
            </h2>
            <p className="text-small" style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Popular medicines with pack capacity and MRP pricing.
            </p>
          </div>

          <Link to="/stock" className="product-view-all">
            View Full Stock <ArrowRight size={15} />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="product-filter-tabs" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`product-tab ${active ? 'product-tab-active' : ''}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="card product-card">
              <div className="product-image-box">
                <ProductIllustration product={product} />
                <div className="product-badge-wrap">
                  <StatusBadge status={product.status} />
                </div>
              </div>

              <div className="product-body">
                <div className="product-brand">{product.brand}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-generic">{product.genericName}</p>

                <div className="product-capacity-row">
                  <span className="product-capacity-label">Capacity:</span>
                  <span className="product-capacity-val tabular">{product.capacity}</span>
                </div>

                <div className="product-footer">
                  <div>
                    <div className="product-price-label">MRP</div>
                    <div className="product-price tabular">
                      &#8377;{product.price.toFixed(2)}
                    </div>
                  </div>
                  <Link
                    to={`/stock?q=${encodeURIComponent(product.name.split(' ')[0])}`}
                    className="btn btn-outline product-check-btn"
                  >
                    Check Stock
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
