import {useState, useLayoutEffect, useMemo, useRef, useEffect} from 'react';
import type {Tab} from '../types/tab';

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d')!;

function getTabWidth(tab: Tab, isActive: boolean): number {
    if (tab.pinned) return 48;
    ctx.font = `${isActive ? '500' : '400'} 13px Inter, system-ui, sans-serif`;
    const textWidth = ctx.measureText(tab.label).width;
    return 72 + textWidth;
}

export function useOverflow(tabs: Tab[], activeId: string) {
    const tabsBarRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [barWidth, setBarWidth] = useState(0);
    const [fontsLoaded, setFontsLoaded] = useState(false);
    useLayoutEffect(() => {
        const bar = tabsBarRef.current;
        if (!bar) return;
        const ro = new ResizeObserver((entries) => {
            setBarWidth(entries[0].contentRect.width);
        });
        ro.observe(bar);
        return () => ro.disconnect();
    }, []);
    useEffect(() => {
        document.fonts.ready.then(() => setFontsLoaded(true));
    }, []);
    return useMemo(() => {
        const OVERFLOW_BTN_W = 48;
        const ADD_BTN_W = 36;
        const pinnedTabs = tabs.filter(t => t.pinned);
        const unpinnedTabs = tabs.filter(t => !t.pinned);
        const unpinnedWidths = unpinnedTabs.map(t => getTabWidth(t, t.id === activeId));
        const totalUnpinnedW = unpinnedWidths.reduce((sum, w) => sum + w, 0);
        const pinnedWidth = pinnedTabs.length * 48;
        const requiredW = pinnedWidth + totalUnpinnedW + ADD_BTN_W;
        let visibleCount = unpinnedTabs.length;
        if (barWidth > 0 && requiredW > barWidth) {
            const available = barWidth - OVERFLOW_BTN_W - ADD_BTN_W - pinnedWidth;
            let used = 0;
            let count = 0;
            for (const w of unpinnedWidths) {
                if (used + w <= available) {
                    used += w;
                    count++;
                } else {
                    break;
                }
            }
            visibleCount = count;
        }
        return {
            tabsBarRef,
            containerRef,
            visiblePinned: pinnedTabs,
            visibleUnpinned: unpinnedTabs.slice(0, visibleCount),
            hiddenTabs: unpinnedTabs.slice(visibleCount),
            recalculate: () => {
            },
            _fontsTrigger: fontsLoaded
        };
    }, [tabs, activeId, barWidth, fontsLoaded]);
}
