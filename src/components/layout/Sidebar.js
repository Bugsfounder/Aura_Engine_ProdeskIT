'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

/**
 * Navigation items for the sidebar.
 * Each item has an icon (emoji for simplicity), label, and href.
 */
const NAV_ITEMS = [
  {
    section: 'Overview',
    items: [
      { 
        label: 'Dashboard', 
        href: '/', 
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
          </svg>
        )
      },
      { 
        label: 'Inventory', 
        href: '/inventory',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 8V21H3V8" /><path d="M1 3H23V8H1V3Z" /><path d="M10 12H14" />
          </svg>
        )
      },
    ],
  },
  {
    section: 'Management',
    items: [
      { 
        label: 'Low Stock', 
        href: '/inventory?status=Low+Stock',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        )
      },
      { 
        label: 'Out of Stock', 
        href: '/inventory?status=Out+of+Stock',
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )
      },
    ],
  },
];

/**
 * Sidebar Component
 *
 * Collapsible sidebar navigation with:
 * - Active route highlighting
 * - Grouped navigation sections
 * - Mobile responsive overlay
 * - Collapse/expand toggle
 */
export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href.split('?')[0]);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.visible : ''}`}
        onClick={onMobileClose}
        aria-hidden="true"
      />

      <aside
        className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${
          mobileOpen ? styles.mobileOpen : ''
        }`}
        role="navigation"
        aria-label="Main Navigation"
      >
        {/* Logo Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>Aura Engine</span>
            <span className={styles.logoSubtitle}>Smart Inventory</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className={styles.navSection}>
          {NAV_ITEMS.map((section) => (
            <div key={section.section} className={styles.sectionGroup}>
              <div className={styles.navLabel}>{section.section}</div>
              <ul className={styles.navList}>
                {section.items.map((item) => (
                  <li key={item.href} className={styles.navItem}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${
                        isActive(item.href) ? styles.active : ''
                      }`}
                      onClick={onMobileClose}
                    >
                      <span className={styles.navIcon}>{item.icon}</span>
                      <span className={styles.navText}>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Collapse Toggle */}
        <button
          className={styles.collapseBtn}
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className={styles.collapseIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={collapsed ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
            </svg>
          </span>
          {!collapsed && <span>Hide Sidebar</span>}
        </button>
      </aside>
    </>
  );
}
