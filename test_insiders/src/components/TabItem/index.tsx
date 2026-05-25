import React, {useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useSortable} from '@dnd-kit/sortable';

import type {Tab} from '../../types/tab.ts';

interface Props {
    tab: Tab;
    isActive: boolean;
    onClick: () => void;
    onClose: () => void;
    onTogglePin: () => void;
    isOverlay?: boolean;
}

import {
    getTabStyle,
    getIconStyle,
    getLabelStyle,
    getCloseBtnStyle,
    contextMenuStyle,
    getContextMenuItemStyle
} from './styles';

const TabIcon: React.FC<{
    tab: Tab;
    isActive: boolean;
    isHovered: boolean;
    isOverlay: boolean;
    isPinned: boolean
}> = ({tab, isActive, isHovered, isOverlay, isPinned}) => {
    if (tab.iconType === 'img') {
        return (
            <img
                src={tab.icon}
                alt=""
                width={15}
                height={15}
                style={getIconStyle(isActive, isHovered, isOverlay, isPinned)}
                draggable={false}
            />
        );
    }
    return <span style={{
        fontSize: '14px',
        flexShrink: 0,
        width: '15px',
        height: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    }}>{tab.icon}</span>;
};

export const TabItem: React.FC<Props> = ({
                                             tab,
                                             isActive,
                                             onClick,
                                             onClose,
                                             onTogglePin,
                                             isOverlay = false,
                                         }) => {
    const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({
        id: tab.id,
        disabled: tab.pinned,
    });
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isCloseHovered, setIsCloseHovered] = useState(false);
    const [isMenuHovered, setIsMenuHovered] = useState(false);

    const style = getTabStyle(tab.pinned || false, isActive, isHovered, isDragging, isOverlay, transform, transition);

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setContextMenu({x: e.clientX, y: e.clientY});
    };
    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClose();
    };
    React.useEffect(() => {
        if (!contextMenu) return;
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setContextMenu(null);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [contextMenu]);

    if (tab.pinned) {
        return (
            <>
                <div
                    ref={setNodeRef}
                    data-tab-item
                    style={style}
                    onClick={onClick}
                    onContextMenu={handleContextMenu}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    title={tab.label}
                    role="tab"
                    aria-selected={isActive}
                >
                    <TabIcon tab={tab} isActive={isActive} isHovered={isHovered} isOverlay={false} isPinned={true}/>
                </div>
                {contextMenu && createPortal(
                    <div ref={menuRef} style={{...contextMenuStyle, top: contextMenu.y, left: contextMenu.x}}>
                        <button
                            style={getContextMenuItemStyle(isMenuHovered)}
                            onMouseEnter={() => setIsMenuHovered(true)}
                            onMouseLeave={() => setIsMenuHovered(false)}
                            onClick={(e) => {
                                e.stopPropagation();
                                onTogglePin();
                                setContextMenu(null);
                            }}
                        >
                            <img src="/fi-rs-thumbtack.png" alt="" width={14} height={14} style={{opacity: 0.6}}/>
                            Tab ablösen
                        </button>
                    </div>,
                    document.body
                )}
            </>
        );
    }

    if (isOverlay) {
        return (
            <div style={style}>
                <TabIcon tab={tab} isActive={isActive} isHovered={false} isOverlay={true} isPinned={false}/>
                <span style={getLabelStyle(isActive, true)}>{tab.label}</span>
            </div>
        );
    }

    return (
        <>
            <div
                ref={setNodeRef}
                data-tab-item
                style={style}
                onClick={onClick}
                onContextMenu={handleContextMenu}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-selected={isActive}
                {...attributes}
                {...listeners}
                role="tab"
            >
                <TabIcon tab={tab} isActive={isActive} isHovered={isHovered} isOverlay={false} isPinned={false}/>
                <span style={getLabelStyle(isActive, false)}>{tab.label}</span>
                <button
                    style={getCloseBtnStyle(isActive, isHovered, isCloseHovered)}
                    onMouseEnter={() => setIsCloseHovered(true)}
                    onMouseLeave={() => setIsCloseHovered(false)}
                    onClick={handleClose}
                    aria-label={`${tab.label} schließen`}
                    title="Tab schließen"
                >
                    <img src="/Vector%20(1).png" alt="schließen" width={14} height={14} draggable={false}/>
                </button>
            </div>
            {contextMenu && createPortal(
                <div ref={menuRef} style={{...contextMenuStyle, top: contextMenu.y, left: contextMenu.x}}>
                    <button
                        style={getContextMenuItemStyle(isMenuHovered)}
                        onMouseEnter={() => setIsMenuHovered(true)}
                        onMouseLeave={() => setIsMenuHovered(false)}
                        onClick={(e) => {
                            e.stopPropagation();
                            onTogglePin();
                            setContextMenu(null);
                        }}
                    >
                        <img src="/fi-rs-thumbtack.png" alt="" width={14} height={14} style={{opacity: 0.6}}/>
                        Tab anpinnen
                    </button>
                </div>,
                document.body
            )}
        </>
    );
};
