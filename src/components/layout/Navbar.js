'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

/**
 * Page titles mapped to pathnames.
 */
const PAGE_TITLES = {
  '/': { title: 'Dashboard', subtitle: 'Overview & Statistics' },
  '/inventory': { title: 'Inventory', subtitle: 'Product Management' },
};

/**
 * Navbar Component
 */
export default function Navbar({ collapsed, onMobileToggle }) {
  const pathname = usePathname();
  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState(null);
  const [online, setOnline] = useState(false);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await fetch('/api/status');
        const data = await res.json();
        setOnline(data.connected);
      } catch (e) {
        setOnline(false);
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  const pageInfo = PAGE_TITLES[pathname] || PAGE_TITLES['/'];

  const handleSeed = async () => {
    if (seeding) return;

    setSeeding(true);
    setSeedResult(null);

    try {
      const response = await fetch('/api/seed', { method: 'POST' });
      const result = await response.json();

      if (result.success) {
        setSeedResult({ type: 'success', message: result.message });
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setSeedResult({ type: 'error', message: result.error });
      }
    } catch (error) {
      setSeedResult({ type: 'error', message: 'Failed to seed database' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <header
      className={`${styles.navbar} ${collapsed ? styles.collapsed : ''}`}
      role="banner"
    >
      <div className={styles.navLeft}>
        <button
          className={styles.hamburger}
          onClick={onMobileToggle}
          aria-label="Toggle navigation menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div>
          <h1 className={styles.pageTitle}>
            {pageInfo.title}
            <span className={styles.pageSubtitle}>{pageInfo.subtitle}</span>
          </h1>
        </div>
      </div>

      <div className={styles.navRight}>
        <button
          className={`${styles.seedBtn} ${seeding ? styles.seeding : ''}`}
          onClick={handleSeed}
          disabled={seeding}
          title="Seed database with 50,000 products"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <span>{seeding ? 'Seeding...' : seedResult ? seedResult.message : 'Seed Database'}</span>
        </button>

        <div className={styles.statusIndicator}>
          <div className={`${styles.statusDot} ${online ? styles.online : styles.offline}`} />
          <span className={styles.statusText}>{online ? 'Live Mode' : 'Mock Mode'}</span>
        </div>

        <div className={styles.avatar} title="Jonathan Hayes">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
          </svg>
        </div>
      </div>
    </header>
  );
}
