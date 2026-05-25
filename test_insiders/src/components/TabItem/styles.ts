import React from 'react';
import { CSS } from '@dnd-kit/utilities';
import type { Transform } from '@dnd-kit/utilities';

export const getTabStyle = (
    isPinned: boolean,
    isActive: boolean,
    isHovered: boolean,
    isDragging: boolean,
    isOverlay: boolean,
    transform: Transform | null,
    transition: string | undefined
): React.CSSProperties => {
    if (isOverlay) {
        return {
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '0 14px',
            height: '48px',
            width: '130px',
            background: 'var(--drag-bg)',
            color: '#ffffff',
            cursor: 'grabbing',
            boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
            pointerEvents: 'none',
        };
    }

    const baseStyle: React.CSSProperties = {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: isPinned ? '0' : '0 14px',
        height: '100%',
        minWidth: isPinned ? '48px' : '0',
        width: isPinned ? '48px' : undefined,
        flex: isPinned ? '0 0 auto' : '0 0 auto',
        justifyContent: isPinned ? 'center' : 'flex-start',
        background: isActive ? 'var(--content-bg)' : isHovered ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.5)',
        color: isActive ? 'var(--tab-active-fg)' : isHovered ? '#4b5563' : 'var(--tab-fg)',
        cursor: 'pointer',
        border: 'none',
        borderTop: `2px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
        borderRight: '1px solid var(--bar-border)',
        transition: 'background var(--transition), color var(--transition), border-color var(--transition)',
        outline: 'none',
        whiteSpace: 'nowrap',
        transform: CSS.Transform.toString(transform),
        ...(!isPinned ? {transition} : {}),
        opacity: isDragging ? 0 : 1,
        zIndex: isActive ? 10 : 1,
    };

    return baseStyle;
};

export const getIconStyle = (isActive: boolean, isHovered: boolean, isOverlay: boolean, isPinned: boolean): React.CSSProperties => {
    let filter = 'brightness(0) saturate(0) opacity(0.42)';
    if (isActive || isOverlay || (isPinned && isActive)) {
        filter = 'brightness(0) saturate(100%) invert(25%) sepia(90%) saturate(1600%) hue-rotate(213deg) brightness(100%) contrast(95%)';
    } else if (isHovered) {
        filter = 'brightness(0) saturate(0) opacity(0.6)';
    }

    return {
        flexShrink: 0,
        display: 'block',
        width: '15px',
        height: '15px',
        objectFit: 'contain',
        filter,
        transition: 'filter var(--transition)',
    };
};

export const getLabelStyle = (isActive: boolean, isOverlay: boolean): React.CSSProperties => ({
    flex: 1,
    fontSize: '13px',
    fontWeight: isActive ? 500 : 400,
    color: isOverlay ? '#ffffff' : isActive ? 'var(--tab-active-fg)' : 'var(--tab-fg)',
    whiteSpace: 'nowrap',
    lineHeight: 1,
    transition: 'color var(--transition)',
});

export const getCloseBtnStyle = (isActive: boolean, isHovered: boolean, isCloseHovered: boolean): React.CSSProperties => ({
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: 'none',
    background: 'transparent',
    opacity: isActive || isHovered ? 1 : 0,
    cursor: 'pointer',
    padding: 0,
    transition: 'transform 100ms ease, opacity var(--transition)',
    transform: isCloseHovered ? 'scale(1.15)' : 'none',
});

export const contextMenuStyle: React.CSSProperties = {
    position: 'fixed',
    zIndex: 9999,
    background: '#ffffff',
    border: '1px solid var(--bar-border)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-drop)',
    padding: '4px',
    minWidth: '170px',
    animation: 'dropdown-in 100ms ease',
};

export const getContextMenuItemStyle = (isHovered: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    padding: '8px 12px',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    background: isHovered ? 'var(--tab-hover-bg)' : 'transparent',
    color: '#374151',
    cursor: 'pointer',
    fontSize: '13px',
    fontFamily: 'var(--font)',
    textAlign: 'left',
    transition: 'background var(--transition), color var(--transition)',
});
