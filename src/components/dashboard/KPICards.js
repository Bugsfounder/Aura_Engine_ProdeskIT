'use client';

import styles from './KPICards.module.css';

/**
 * Format large numbers with commas and dollar signs.
 */
function formatNumber(num) {
  if (num === undefined || num === null) return '—';
  return num.toLocaleString('en-US');
}

function formatCurrency(num) {
  if (num === undefined || num === null) return '—';
  if (num >= 1000000) {
    return '$' + (num / 1000000).toFixed(2) + 'M';
  }
  if (num >= 1000) {
    return '$' + (num / 1000).toFixed(1) + 'K';
  }
  return '$' + num.toFixed(2);
}

/**
 * KPICards Component
 *
 * Displays 4 key performance indicator cards:
 * 1. Total SKUs (primary)
 * 2. Total Inventory Value (success/green)
 * 3. Low Stock Items (warning/amber)
 * 4. Out of Stock Items (danger/red)
 *
 * Shows skeleton loaders when data is being fetched.
 */
export default function KPICards({ data, loading }) {
  if (loading) {
    return (
      <div className={styles.cardsGrid}>
        {[...Array(4)].map((_, i) => (
          <div key={i} className={styles.skeletonCard}>
            <div className={`${styles.skeletonIcon} skeleton`} />
            <div className={`${styles.skeletonValue} skeleton`} />
            <div className={`${styles.skeletonLabel} skeleton`} />
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      label: 'Total SKUs',
      value: formatNumber(data?.totalSKUs),
      variant: 'primary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 8V21H3V8" /><path d="M1 3H23V8H1V3Z" /><path d="M10 12H14" />
        </svg>
      )
    },
    {
      label: 'Inventory Value',
      value: formatCurrency(data?.totalValue),
      variant: 'success',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      )
    },
    {
      label: 'Low Stock',
      value: formatNumber(data?.lowStock),
      variant: 'warning',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      )
    },
    {
      label: 'Out of Stock',
      value: formatNumber(data?.outOfStock),
      variant: 'danger',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      )
    },
  ];

  return (
    <div className={styles.cardsGrid} id="kpi-cards">
      {cards.map((card) => (
        <div key={card.label} className={`${styles.card} ${styles[card.variant]}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}>{card.icon}</div>
            {card.trend && (
              <span
                className={`${styles.cardTrend} ${
                  card.trend === 'up' ? styles.trendUp : styles.trendDown
                }`}
              >
                Alert
              </span>
            )}
          </div>
          <div className={styles.cardContent}>
            <div className={styles.cardValue}>{card.value}</div>
            <div className={styles.cardLabel}>{card.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
