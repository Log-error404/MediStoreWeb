import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/pharmacyData';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <BrandLogo variant="light" showTagline size="md" />
            <p className="footer-desc">
              Licensed retail pharmacy in New Delhi providing authentic medicines,
              hospital supply pricing, and qualified pharmacist guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/stock">Medicine Stock</Link></li>
              <li><Link to="/price-list">Hospital Price List</Link></li>
              <li><Link to="/pharmacist">Registered Pharmacist</Link></li>
              <li><Link to="/licence">Pharmacy Licence</Link></li>
              <li><Link to="/qr-poster">Store QR Poster (A4)</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="footer-contact-list">
              <li>
                <Phone size={15} />
                <a href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`} className="tabular">
                  {STORE_INFO.phone}
                </a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${STORE_INFO.email}`}>{STORE_INFO.email}</a>
              </li>
              <li>
                <MapPin size={15} />
                <span>{STORE_INFO.addressFull}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {STORE_INFO.copyrightYear} {STORE_INFO.name}. All rights reserved.
          </p>

          <div className="footer-bottom-right">
            <div className="footer-socials" aria-label="Social media">
              <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#youtube" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
            <div className="footer-legal">
              <Link to="/privacy">Privacy Policy</Link>
              <span aria-hidden="true">|</span>
              <Link to="/privacy#terms">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
