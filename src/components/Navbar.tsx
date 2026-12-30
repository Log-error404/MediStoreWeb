import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/pharmacyData';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Product', to: '/#products' },
  { label: 'About', to: '/licence' },
  { label: 'Services', to: '/pharmacist' },
  { label: 'Stock', to: '/stock' },
  { label: 'Price List', to: '/price-list' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const isNavActive = (to: string, routerActive: boolean) => {
    if (to === '/') return pathname === '/' && hash !== '#products';
    if (to === '/#products') return pathname === '/' && hash === '#products';
    return routerActive;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/stock?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/stock');
    }
    setMobileOpen(false);
  };

  return (
    <header className="site-header no-print">
      <div className="header-top">
        <div className="container header-top-inner">
          <Link to="/" className="header-logo-link" aria-label="Aarogya Medical Store Home">
            <BrandLogo size="md" />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isNavActive(item.to, isActive) ? 'nav-link-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-right">
            <Link to="/contact" className="header-location" title="View store location">
              <MapPin size={15} />
              <span>{STORE_INFO.addressShort}</span>
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Medicine Search Strip */}
      <div className="header-search-strip">
        <div className="container">
          <form onSubmit={handleSearch} className="header-search-form" role="search">
            <div className="header-search-input-wrap">
              <Search size={16} className="header-search-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines by name, brand, or salt..."
                className="header-search-input"
                aria-label="Search medicines"
              />
            </div>
            <button type="submit" className="btn btn-secondary header-search-btn">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer">
          <div className="container mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-link ${isNavActive(item.to, isActive) ? 'mobile-nav-link-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-nav-meta">
              <MapPin size={15} />
              <span>{STORE_INFO.addressFull}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
