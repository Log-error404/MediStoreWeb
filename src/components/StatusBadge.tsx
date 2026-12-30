import React from 'react';
import type { StockStatus } from '../data/pharmacyData';

interface StatusBadgeProps {
  status: StockStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const variantClass =
    status === 'In Stock'
      ? 'badge-in-stock'
      : status === 'Low Stock'
      ? 'badge-low-stock'
      : 'badge-out-of-stock';

  return (
    <span className={`badge ${variantClass}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
};
