import React from 'react';

const WHATSAPP_NUMBER = '919822401802';
const WHATSAPP_MESSAGE =
  'Hello BestBill team, I would like to get more details about BestBill POS software.';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/**
 * Floating WhatsApp inquiry widget anchored on the bottom-right with a top
 * "Get More Details" notification pill that opens a direct chat with +91 9822401802.
 */
const WhatsAppFloatingButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (+91 9822401802) to get more details"
      title="Chat on WhatsApp (+91 9822401802)"
      style={{
        position: 'fixed',
        bottom: '22px',
        right: '22px',
        zIndex: 950,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'transform 0.25s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
      }}
    >
      {/* Red Notification Badge on Top */}
      <span
        style={{
          position: 'relative',
          zIndex: 2,
          marginBottom: '-6px',
          display: 'inline-flex',
          alignItems: 'center',
          backgroundColor: '#ef4444',
          color: '#ffffff',
          fontSize: '11px',
          fontWeight: 900,
          letterSpacing: '0.02em',
          padding: '5px 12px',
          borderRadius: '9999px',
          border: '2px solid #ffffff',
          boxShadow: '0 6px 16px rgba(239, 68, 68, 0.45)',
          whiteSpace: 'nowrap',
          lineHeight: 1.1
        }}
      >
        Chat with Us on WhatsApp
      </span>

      {/* WhatsApp Floating Circular Icon */}
      <span
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '9999px',
          backgroundColor: '#25D366',
          color: '#ffffff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2.5px solid #ffffff',
          boxShadow: '0 10px 28px rgba(37, 211, 102, 0.45)'
        }}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.82 3 3 8.82 3 16C3 18.58 3.76 20.99 5.06 23.02L3.54 28.56L9.22 27.07C11.21 28.23 13.52 28.9 16 28.9C23.18 28.9 29 23.08 29 15.9C29 8.72 23.18 3 16 3ZM16 26.58C13.84 26.58 11.83 25.96 10.12 24.89L9.7 24.64L6.33 25.52L7.23 22.24L6.95 21.8C5.78 19.99 5.1 17.83 5.1 15.52C5.1 9.88 10 5.32 16 5.32C22 5.32 26.68 9.88 26.68 15.9C26.68 21.92 22 26.58 16 26.58ZM21.96 18.88C21.63 18.72 20.02 17.93 19.72 17.82C19.42 17.71 19.2 17.65 18.98 17.98C18.76 18.31 18.14 19.04 17.95 19.26C17.76 19.48 17.57 19.51 17.24 19.34C16.91 19.18 15.86 18.83 14.61 17.72C13.64 16.85 12.98 15.78 12.79 15.45C12.6 15.12 12.77 14.94 12.93 14.78C13.08 14.63 13.26 14.39 13.43 14.2C13.59 14.01 13.65 13.87 13.76 13.65C13.87 13.43 13.81 13.24 13.73 13.08C13.65 12.91 12.99 11.31 12.72 10.65C12.46 10.01 12.19 10.1 11.99 10.09C11.8 10.08 11.58 10.08 11.36 10.08C11.14 10.08 10.79 10.16 10.49 10.49C10.19 10.82 9.35 11.6 9.35 13.2C9.35 14.8 10.52 16.34 10.68 16.56C10.84 16.78 12.98 20.07 16.25 21.48C17.03 21.82 17.63 22.02 18.11 22.17C18.89 22.42 19.6 22.38 20.16 22.3C20.79 22.21 22.09 21.51 22.36 20.75C22.63 19.99 22.63 19.34 22.55 19.2C22.47 19.07 22.29 19.04 21.96 18.88Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </a>
  );
};

export default WhatsAppFloatingButton;
