import React from 'react';

interface TechIconProps {
  id: string;
}

export const CreatorTechIcon: React.FC<TechIconProps> = ({ id }) => {
  switch (id) {
    case 'android':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#3ddc84' }} aria-hidden="true">
          <path d="M17.523 15.341a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm-9.546 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm9.812-5.083 1.482-2.567a.42.42 0 1 0-.728-.42l-1.503 2.604a8.994 8.994 0 0 0-10.08 0L5.457 7.27a.42.42 0 1 0-.728.42l1.482 2.568A8.365 8.365 0 0 0 2 17.25h20a8.365 8.365 0 0 0-4.211-6.992z" />
        </svg>
      );
    case 'github':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#f1f5f9' }} aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'linux':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fbbf24' }} aria-hidden="true">
          <path d="M12 2c2.5 0 4 2.2 4 5.2 0 1.6-.4 2.8-.4 2.8s2.4 2.1 2.4 5.5c0 2.5-1.5 4.2-3 4.8l1.2 1.7H13l-.5-1.2h-1l-.5 1.2H7.8L9 20.3c-1.5-.6-3-2.3-3-4.8 0-3.4 2.4-5.5 2.4-5.5S8 8.8 8 7.2C8 4.2 9.5 2 12 2z" />
          <circle cx="10.5" cy="6.5" r="0.6" fill="currentColor" />
          <circle cx="13.5" cy="6.5" r="0.6" fill="currentColor" />
          <path d="M10.5 8.8c.9.7 2.1.7 3 0" />
        </svg>
      );
    case 'fedora':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: '#51a2da' }} aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12v7.2A2.8 2.8 0 0 0 4.8 22H12c5.52 0 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.9" />
          <path d="M12.5 16.5V9.8a2.7 2.7 0 0 1 5.4 0M9 13h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'termux':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#00f0ff' }} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <polyline points="7 10 10 13 7 16" />
          <line x1="12" y1="16" x2="17" y2="16" />
        </svg>
      );
    case 'esp32':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#a855f7' }} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="1.5" />
          <rect x="9" y="9" width="6" height="6" rx="0.5" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
    case 'blender':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#f97316' }} aria-hidden="true">
          <circle cx="14" cy="14" r="6" />
          <circle cx="14" cy="14" r="2.2" fill="currentColor" />
          <path d="M4 11h6.5M6.5 6.5l5.5 3.5M6 17l3.5-2.5" />
        </svg>
      );
    case 'flstudio':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#fb923c' }} aria-hidden="true">
          <path d="M12 4c3.5 0 6 3 6 7 0 5-3 9-6 9s-6-4-6-9c0-4 2.5-7 6-7z" />
          <path d="M12 4c.8-1.5 2.5-2.2 4-2" />
          <path d="M9 10h6M10 14h4" />
        </svg>
      );
    case 'windows':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#38bdf8' }} aria-hidden="true">
          <path d="M3 5.5 10.5 4.4v7.1H3V5.5zm8.6-1.2L21 3v8.5h-9.4V4.3zM3 12.6h7.5v7.1L3 18.6v-6zm8.6 0H21V21l-9.4-1.3v-7.1z" />
        </svg>
      );
  }
};
