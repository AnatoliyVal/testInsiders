import React, {useState, useRef, useEffect} from 'react';
import type {Tab} from '../../types/tab.ts';

interface Props {
    hiddenTabs: Tab[];
    activeId: string;
    onActivate: (tab: Tab) => void;
    onClose: (id: string) => void;
}

import {menuStyle, getTriggerStyle, dropdownStyle, getRowStyle, getRowBtnStyle, getCloseBtnStyle} from './styles';

const TabIconSmall: React.FC<{ tab: Tab; isActive: boolean }> = ({tab, isActive}) => {
    if (tab.iconType === 'img') {
        return (
            <img
                src={tab.icon}
                alt=""
                width={15}
                height={15}
                style={{
                    flexShrink: 0,
                    display: 'block',
                    objectFit: 'contain',
                    filter: isActive
                        ? 'brightness(0) saturate(100%) invert(25%) sepia(90%) saturate(1600%) hue-rotate(213deg) brightness(100%)'
                        : 'brightness(0) saturate(0) opacity(0.42)'
                }}
                draggable={false}
            />
        );
    }
    return <span style={{fontSize: 13, width: 15, display: 'inline-block', textAlign: 'center'}}>{tab.icon}</span>;
};

export const OverflowMenu: React.FC<Props> = ({
                                                  hiddenTabs,
                                                  activeId,
                                                  onActivate,
                                                  onClose,
                                              }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const [isTriggerHovered, setIsTriggerHovered] = useState(false);
    const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
    const [hoveredCloseId, setHoveredCloseId] = useState<string | null>(null);

    useEffect(() => {
        if (!open) return;
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    const hidden = hiddenTabs.length === 0;

    return (
        <>
            <div style={{...menuStyle, display: hidden ? 'none' : 'flex'}} ref={ref}>
                <button
                    style={getTriggerStyle(isTriggerHovered, open)}
                    onMouseEnter={() => setIsTriggerHovered(true)}
                    onMouseLeave={() => setIsTriggerHovered(false)}
                    onClick={() => setOpen(v => !v)}
                    aria-label={`${hiddenTabs.length} weitere Tabs`}
                    aria-expanded={open}
                >
                    <svg
                        width="12"
                        height="8"
                        viewBox="0 0 12 8"
                        fill="none"
                        stroke="#3B4042"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {open ? <path d="M1 7l5-5 5 5"/> : <path d="M1 1l5 5 5-5"/>}
                    </svg>
                </button>
                {open && (
                    <div style={dropdownStyle} role="listbox">
                        {hiddenTabs.map(tab => {
                            const isActive = tab.id === activeId;
                            const isRowHovered = hoveredRowId === tab.id;
                            const isCloseHovered = hoveredCloseId === tab.id;

                            return (
                                <div
                                    key={tab.id}
                                    style={getRowStyle(isActive, isRowHovered)}
                                    onMouseEnter={() => setHoveredRowId(tab.id)}
                                    onMouseLeave={() => setHoveredRowId(null)}
                                    role="option"
                                    aria-selected={isActive}
                                >
                                    <button
                                        style={getRowBtnStyle(isActive)}
                                        onClick={() => {
                                            onActivate(tab);
                                            setOpen(false);
                                        }}
                                    >
                                        <TabIconSmall tab={tab} isActive={isActive}/>
                                        <span style={{flex: 1}}>{tab.label}</span>
                                    </button>
                                    <button
                                        style={getCloseBtnStyle(isRowHovered, isCloseHovered)}
                                        onMouseEnter={() => setHoveredCloseId(tab.id)}
                                        onMouseLeave={() => setHoveredCloseId(null)}
                                        title="Tab schließen"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onClose(tab.id);
                                        }}
                                        aria-label={`${tab.label} schließen`}
                                    >
                                        <img src="/Vector%20(1).png" alt="schließen" width={14} height={14}
                                             draggable={false}/>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
};
