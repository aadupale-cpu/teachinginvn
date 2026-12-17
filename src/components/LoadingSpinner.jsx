import React from 'react';

/**
 * LoadingSpinner - Inline spinner component
 */
export const LoadingSpinner = ({ size = 'medium', className = '' }: { size?: 'small' | 'medium' | 'large'; className?: string }) => {
  const sizeMap = { small: '16px', medium: '24px', large: '32px' };
  const diameter = sizeMap[size] || sizeMap.medium;

  return (
    <svg width={parseInt(diameter) * 2} height={parseInt(diameter) * 2} className={className} viewBox='0 0 24 24' aria-hidden='true'>
      <circle
        cx='12'
        cy='12'
        r='5'
        stroke='currentColor'
        strokeWidth='1.2'
        fill='none'
        style={{ transform: 'rotate(-90deg)', animation: 'spin 1s linear infinite' }}
      />
      <style>
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      </style>
    </svg>
  );
};

/**
 * LoadingOverlay - Full-screen loading overlay
 */
export const LoadingOverlay = ({ children, text = 'Loading...' }: { children?: ReactNode; text?: string }) => {
  return (
    <div style={
      position: 'fixed',
      inset: 0,
      background: 'rgba(255, 255, 255, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    }>
      <div style={{ textAlign: 'center' }}>
        <LoadingSpinner size="large" />
        <p style={{ margin: '1rem 0', color: '#555' }}>{text}</p>
      </div>
    </div>
  );
};

/**
 * SkeletonCard - Content placeholder for sections
 */
export const SkeletonCard = ({ className, hasHeader = true }: { className?: string; hasHeader?: boolean }) => {
  const headerHeight = hasHeader ? '1rem' : 0;
  const skeletonHeight = hasHeader ? '2rem' : '1rem';

  return (
    <div style={{ background: '#f5f5f5', borderRadius: '8px', overflow: 'hidden', margin: '1rem 0' }}>
      <div style={{ height: headerHeight, background: '#e0e0e0' }} />
      <div style={{ height: skeletonHeight, width: '100%', background: '#e0e0e0' }} />
      <div style={{ height: skeletonHeight / 2, width: '60%', background: '#e0e0e0', margin: '0.5rem auto' }} />
    </div>
  );
};
