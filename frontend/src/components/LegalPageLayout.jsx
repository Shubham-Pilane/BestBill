import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import ThemeToggle from './ThemeToggle';

const LegalPageLayout = ({ title, subtitle, lastUpdated, children }) => {
  const { isLight, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bb-bg)', color: 'var(--bb-text-primary)' }}>
      {/* Top Bar */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'var(--bb-bg-header)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--bb-border-subtle)'
      }}>
        <div style={{
          maxWidth: '960px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--bb-text-high)',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '14px',
                padding: '8px 14px',
                borderRadius: '10px',
                backgroundColor: 'var(--bb-bg-chip)',
                border: '1px solid var(--bb-border-mid)'
              }}
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link to="/" style={{ fontWeight: 900, fontSize: '18px', color: 'var(--bb-text-primary)', textDecoration: 'none' }}>
              Best<span style={{ color: 'var(--bb-sky-text)' }}>Bill</span>
            </Link>
          </div>
          <ThemeToggle isLight={isLight} onToggle={toggleTheme} />
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ marginBottom: '36px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '100px',
            backgroundColor: 'rgba(14, 165, 233, 0.1)',
            border: '1px solid rgba(14, 165, 233, 0.25)',
            color: 'var(--bb-sky-text)',
            fontSize: '12px',
            fontWeight: 800,
            marginBottom: '14px'
          }}>
            <Shield size={14} /> BestBill Solutions Private Limited
          </div>
          <h1 style={{ fontSize: '36px', fontWeight: 900, lineHeight: 1.15, marginBottom: '10px' }}>{title}</h1>
          {subtitle && (
            <p style={{ color: 'var(--bb-text-muted)', fontSize: '16px', lineHeight: 1.6, marginBottom: '8px' }}>
              {subtitle}
            </p>
          )}
          {lastUpdated && (
            <p style={{ color: 'var(--bb-text-dim)', fontSize: '13px', fontWeight: 600 }}>
              Last updated: {lastUpdated}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: 'var(--bb-bg-footer)',
        borderTop: '1px solid var(--bb-border-subtle)',
        padding: '28px 24px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '10px', fontSize: '13px', fontWeight: 700 }}>
          <Link to="/" style={{ color: 'var(--bb-sky-text)', textDecoration: 'none' }}>Home</Link>
          <Link to="/privacy-policy" style={{ color: 'var(--bb-sky-text)', textDecoration: 'none' }}>Privacy Policy</Link>
          <Link to="/delete-account" style={{ color: 'var(--bb-sky-text)', textDecoration: 'none' }}>Account &amp; Data Deletion</Link>
        </div>
        <p style={{ color: 'var(--bb-text-footer)', fontSize: '12px', fontWeight: 600 }}>
          © {new Date().getFullYear()} BestBill Solutions Private Limited (CIN: U62090PN2026PTC262563)
        </p>
      </footer>
    </div>
  );
};

export const PolicySection = ({ icon, title, children }) => (
  <section
    className="glass-card"
    style={{
      padding: '28px',
      borderRadius: '20px',
      border: '1px solid var(--bb-border-card)',
      backgroundColor: 'var(--bb-bg-card)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}
  >
    <h2 style={{
      fontSize: '20px',
      fontWeight: 800,
      color: 'var(--bb-text-primary)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      {icon}
      <span>{title}</span>
    </h2>
    <div style={{ color: 'var(--bb-text-body)', fontSize: '14.5px', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {children}
    </div>
  </section>
);

export default LegalPageLayout;
