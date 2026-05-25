import React from 'react';

export const menuStyle: React.CSSProperties = {
    position: 'relative',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    padding: '0 0 0 8px',
    alignSelf: 'stretch',
    gap: '8px',
};

export const getTriggerStyle = (isHovered: boolean, isOpen: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '100%',
    border: 'none',
    background: isHovered || isOpen ? '#3d80d1' : '#E1EAED',
    color: 'var(--tab-fg)',
    cursor: 'pointer',
    transition: 'background var(--transition)',
    padding: 0,
    flexShrink: 0,
});

export const dropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: 'calc(100% + 4px)',
    right: '8px',
    zIndex: 1000,
    minWidth: '230px',
    background: '#ffffff',
    border: '1px solid var(--bar-border)',
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 8px 28px rgba(0,0,0,0.12)',
    padding: '6px',
    animation: 'dropdown-in 130ms ease',
};

export const getRowStyle = (isActive: boolean, isHovered: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    borderRadius: 'var(--radius-sm)',
    transition: 'background var(--transition)',
    padding: '0 4px 0 0',
    background: isActive ? 'transparent' : isHovered ? '#f4f5f7' : 'transparent',
});

export const getRowBtnStyle = (isActive: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flex: 1,
    padding: '9px 8px 9px 10px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '13px',
    fontFamily: 'var(--font)',
    color: isActive ? '#111827' : '#374151',
    fontWeight: isActive ? 500 : 400,
    textAlign: 'left',
});

export const getCloseBtnStyle = (isRowHovered: boolean, isCloseHovered: boolean): React.CSSProperties => ({
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '22px',
    height: '22px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    padding: 0,
    borderRadius: '50%',
    opacity: isRowHovered ? 1 : 0,
    transition: 'opacity var(--transition)',
    transform: isCloseHovered ? 'scale(1.1)' : 'none',
});
