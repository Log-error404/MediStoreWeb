import React, { useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { HOSPITAL_PRICE_LIST } from '../data/pharmacyData';

export const PriceListPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HOSPITAL_PRICE_LIST;
    return HOSPITAL_PRICE_LIST.filter(
      (item) =>
        item.brand.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <PageBanner
        title="Hospital Pharmacy Price List"
        subtitle="Special Pricing for Hospitals"
      />

      <section style={{ padding: '32px 0 56px' }}>
        <div className="container">
          {/* Search + Print bar */}
          <div
            className="card no-print"
            style={{
              padding: '18px 20px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '480px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by brand or generic name..."
                className="input-field"
                style={{ paddingLeft: '36px' }}
                aria-label="Search hospital price list"
              />
            </div>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              Print Price List
            </button>
          </div>

          {/* Price Table */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  minWidth: '640px',
                  textAlign: 'left',
                }}
              >
                <thead>
                  <tr
                    style={{
                      backgroundColor: 'var(--color-light-grey)',
                      borderBottom: '1px solid var(--color-border)',
                      fontSize: '13px',
                      color: 'var(--color-navy)',
                    }}
                  >
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Manufacturer</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Brand</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Generic Name</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Pack</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600, textAlign: 'right' }}>
                      PTR (₹)
                    </th>
                    <th style={{ padding: '14px 16px', fontWeight: 600, textAlign: 'right' }}>
                      PTC (₹)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        style={{
                          padding: '36px 16px',
                          textAlign: 'center',
                          color: 'var(--color-text-muted)',
                          fontSize: '14px',
                        }}
                      >
                        No items matched &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((item) => (
                      <tr
                        key={item.id}
                        style={{
                          borderBottom: '1px solid var(--color-border)',
                          fontSize: '14px',
                        }}
                      >
                        <td style={{ padding: '14px 16px', fontWeight: 500 }}>
                          {item.manufacturer}
                        </td>
                        <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--color-navy)' }}>
                          {item.brand}
                        </td>
                        <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>
                          {item.genericName}
                        </td>
                        <td className="tabular" style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>
                          {item.packInfo}
                        </td>
                        <td
                          className="tabular"
                          style={{ padding: '14px 16px', textAlign: 'right', fontWeight: 500 }}
                        >
                          {item.ptr.toFixed(2)}
                        </td>
                        <td
                          className="tabular"
                          style={{
                            padding: '14px 16px',
                            textAlign: 'right',
                            fontWeight: 600,
                            color: 'var(--color-green-dark)',
                          }}
                        >
                          {item.ptc.toFixed(2)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div
              style={{
                padding: '12px 16px',
                backgroundColor: 'var(--color-light-grey)',
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <span>PTR: Price to Retailer &bull; PTC: Price to Clinic / Hospital</span>
              <span>Rates exclusive of applicable GST unless stated otherwise.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
