import React, {useEffect} from 'react';
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    type DragEndEvent,
    type DragStartEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    horizontalListSortingStrategy,
    arrayMove,
} from '@dnd-kit/sortable';
import {useNavigate, useLocation} from 'react-router-dom';
import {useTabsState} from '../../hooks/useTabsState';
import {useOverflow} from '../../hooks/useOverflow';
import {TabItem} from '../TabItem';
import {OverflowMenu} from '../OverflowMenu';
import type {Tab} from '../../types/tab';

import {tabsBarStyle, tabsStripStyle, getAddBtnStyle} from './styles';

export const Tabs: React.FC = () => {
    const {tabs, setTabs, activeId, setActiveId, closeTab, togglePin, addTab} = useTabsState();
    const {
        containerRef,
        tabsBarRef,
        visiblePinned,
        visibleUnpinned,
        hiddenTabs,
        recalculate
    } = useOverflow(tabs, activeId);
    const navigate = useNavigate();
    const location = useLocation();
    const [dragTab, setDragTab] = React.useState<Tab | null>(null);
    const [isAddHovered, setIsAddHovered] = React.useState(false);

    useEffect(() => {
        const match = tabs.find(t => t.url === location.pathname);
        if (match && match.id !== activeId) setActiveId(match.id);
    }, [tabs, location.pathname, activeId, setActiveId]);
    useEffect(() => {
        recalculate();
    }, [tabs, recalculate]);
    const sensors = useSensors(
        useSensor(PointerSensor, {activationConstraint: {distance: 5}})
    );
    const handleTabClick = (tab: Tab) => {
        setActiveId(tab.id);
        navigate(tab.url);
    };
    const handleDragStart = (event: DragStartEvent) => {
        const tab = tabs.find(t => t.id === event.active.id);
        setDragTab(tab ?? null);
    };
    const handleDragEnd = (event: DragEndEvent) => {
        setDragTab(null);
        const {active, over} = event;
        if (!over || active.id === over.id) return;
        setTabs(prev => {
            const oldIndex = prev.findIndex(t => t.id === active.id);
            const newIndex = prev.findIndex(t => t.id === over.id);
            const moved = arrayMove(prev, oldIndex, newIndex);
            const pinned = moved.filter(t => t.pinned);
            const unpinned = moved.filter(t => !t.pinned);
            return [...pinned, ...unpinned];
        });
    };
    const unpinnedIds = tabs.filter(t => !t.pinned).map(t => t.id);
    return (
        <div style={tabsBarStyle} ref={tabsBarRef}>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div style={tabsStripStyle} ref={containerRef} role="tablist" aria-label="Browser tabs">
                    {visiblePinned.map(tab => (
                        <TabItem
                            key={tab.id}
                            tab={tab}
                            isActive={tab.id === activeId}
                            onClick={() => handleTabClick(tab)}
                            onClose={() => closeTab(tab.id)}
                            onTogglePin={() => togglePin(tab.id)}
                        />
                    ))}
                    <SortableContext items={unpinnedIds} strategy={horizontalListSortingStrategy}>
                        {visibleUnpinned.map(tab => (
                            <TabItem
                                key={tab.id}
                                tab={tab}
                                isActive={tab.id === activeId}
                                onClick={() => handleTabClick(tab)}
                                onClose={() => closeTab(tab.id)}
                                onTogglePin={() => togglePin(tab.id)}
                            />
                        ))}
                    </SortableContext>
                    <button
                        style={getAddBtnStyle(isAddHovered)}
                        onMouseEnter={() => setIsAddHovered(true)}
                        onMouseLeave={() => setIsAddHovered(false)}
                        aria-label="Neuer Tab"
                        title="Neuer Tab"
                        onClick={addTab}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 5v14"/>
                            <path d="M5 12h14"/>
                        </svg>
                    </button>
                </div>
                <DragOverlay dropAnimation={null}>
                    {dragTab ? (
                        <TabItem
                            tab={dragTab}
                            isActive={false}
                            onClick={() => {
                            }}
                            onClose={() => {
                            }}
                            onTogglePin={() => {
                            }}
                            isOverlay
                        />
                    ) : null}
                </DragOverlay>
            </DndContext>
            <OverflowMenu
                hiddenTabs={hiddenTabs}
                activeId={activeId}
                onActivate={handleTabClick}
                onClose={closeTab}
            />
        </div>
    );
};
