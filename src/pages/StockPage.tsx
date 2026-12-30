import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { StatusBadge } from '../components/StatusBadge';
import { MEDICINE_STOCK } from '../data/pharmacyData';

const ITEMS_PER_PAGE = 5;

export const StockPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All Categories');
  const [brand, setBrand] = useState('All Brands');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setPage(1);
  }, [searchParams]);

  const categories = useMemo(
    () => ['All Categories', ...Array.from(new Set(MEDICINE_STOCK.map((m) => m.category)))],
    []
  );

  const brands = useMemo(
    () => ['All Brands', ...Array.from(new Set(MEDICINE_STOCK.map((m) => m.brand)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICINE_STOCK.filter((item) => {
      const matchesQuery =
        !q ||
        item.medicineName.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q);
      const matchesCategory = category === 'All Categories' || item.category === category;
      const matchesBrand = brand === 'All Brands' || item.brand === brand;
      return matchesQuery && matchesCategory && matchesBrand;
    });
  }, [query, category, brand]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div>
      <PageBanner
        title="Medicine Stock"
        subtitle="Check Availability of Medicines"
      />

      <section style={{ padding: '32px 0 56px' }}>
        <div className="container">
          {/* Search & Filters */}
          <div className="card" style={{ padding: '20px', marginBottom: '20px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(220px, 1.5fr) repeat(2, minmax(160px, 0.7fr))',
                gap: '12px',
              }}
              className="stock-filter-grid"
            >
              <div style={{ position: 'relative' }}>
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
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search medicine..."
                  className="input-field"
                  style={{ paddingLeft: '36px' }}
                  aria-label="Search medicine"
                />
              </div>

              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="select-field"
                aria-label="Filter by category"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setPage(1);
                }}
                className="select-field"
                aria-label="Filter by brand"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Stock Table */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  minWidth: '720px',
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
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Medicine Name</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Brand</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Generic Name</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Strength</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Pack Size</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Availability</th>
                    <th style={{ padding: '14px 16px', fontWeight: 600 }}>Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        style={{
                          padding: '36px 16px',
                          textAlign: 'center',
                          color: 'var(--color-text-muted)',
                          fontSize: '14px',
                        }}
                      >
                        No medicines matched your search. Try clearing the filters or call us at +91 98765 43210.
                      </td>
                    </tr>
                  ) : (
                    paginated.map((item) => (
                      <tr
                        key={item.id}
                        style={{
                          borderBottom: '1px solid var(--color-border)',
                          fontSize: '14px',
                        }}
                      >
                        <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--color-navy)' }}>
                          {item.medicineName}
                        </td>
                        <td style={{ padding: '14px 16px' }}>{item.brand}</td>
                        <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>
                          {item.genericName}
                        </td>
                        <td className="tabular" style={{ padding: '14px 16px' }}>
                          {item.strength}
                        </td>
                        <td className="tabular" style={{ padding: '14px 16px' }}>
                          {item.packSize}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <StatusBadge status={item.availability} />
                        </td>
                        <td
                          className="tabular"
                          style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}
                        >
                          {item.lastUpdated}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '14px 16px',
                backgroundColor: 'var(--color-white)',
              }}
            >
              <span className="text-small" style={{ color: 'var(--color-text-muted)' }}>
                Showing {filtered.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(safePage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} medicines
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-white)',
                    color: safePage <= 1 ? '#B0B8C1' : 'var(--color-navy)',
                    cursor: safePage <= 1 ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setPage(pageNum)}
                      style={{
                        minWidth: '32px',
                        height: '32px',
                        padding: '0 8px',
                        borderRadius: '6px',
                        border: active ? '1px solid var(--color-navy)' : '1px solid var(--color-border)',
                        backgroundColor: active ? 'var(--color-navy)' : 'var(--color-white)',
                        color: active ? 'var(--color-white)' : 'var(--color-text)',
                        fontWeight: 600,
                        fontSize: '13px',
                        cursor: 'pointer',
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-white)',
                    color: safePage >= totalPages ? '#B0B8C1' : 'var(--color-navy)',
                    cursor: safePage >= totalPages ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
