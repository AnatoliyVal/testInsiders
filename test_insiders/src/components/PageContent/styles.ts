import React from 'react';

export const pageContentStyle: React.CSSProperties = {
    display: 'flex',
    width: '100%',
    minHeight: '100%',
    padding: '12px',
};

export const pageContentCardStyle: React.CSSProperties = {
    flex: 1,
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    padding: '48px 56px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
};

export const getBackgroundGradientStyle = (color: string): React.CSSProperties => ({
    position: 'absolute',
    top: '-60px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '240px',
    height: '240px',
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    opacity: 0.05,
    pointerEvents: 'none',
});

export const pageContentEmojiStyle: React.CSSProperties = {
    fontSize: '52px',
    lineHeight: 1,
    marginBottom: '20px',
    display: 'block',
    animation: 'float 3s ease-in-out infinite',
};

export const pageContentTitleStyle: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: 700,
    color: '#111827',
    marginBottom: '10px',
    letterSpacing: '-0.3px',
};

export const pageContentDescStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: 1.6,
    marginBottom: '28px',
};

export const pageContentStatsStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
};

export const pageContentStatStyle: React.CSSProperties = {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    padding: '14px 10px',
};

export const pageContentStatValueStyle = (color: string): React.CSSProperties => ({
    fontSize: '20px',
    fontWeight: 700,
    color: color,
    marginBottom: '4px',
});

export const pageContentStatLabelStyle: React.CSSProperties = {
    fontSize: '11px',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
    fontWeight: 500,
};
