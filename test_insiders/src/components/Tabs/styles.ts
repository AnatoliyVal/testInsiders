import React from 'react';

export const tabsBarStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'stretch',
    height: '48px',
    padding: 0,
    position: 'relative',
    userSelect: 'none',
    flexShrink: 0,
    zIndex: 10,
    marginBottom: '-8px',
    paddingBottom: '8px',
    minWidth: 0,
    width: '100%',
};

export const tabsStripStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'stretch',
    flex: 1,
    overflow: 'hidden',
    minWidth: 0,
};

export const getAddBtnStyle = (isHovered: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '28px',
    height: '28px',
    marginLeft: '8px',
    borderRadius: '50%',
    border: 'none',
    background: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
    color: '#7f85a0',
    cursor: 'pointer',
    transition: 'background var(--transition), transform var(--transition)',
    flexShrink: 0,
    transform: isHovered ? 'scale(1.05)' : 'none',
});
