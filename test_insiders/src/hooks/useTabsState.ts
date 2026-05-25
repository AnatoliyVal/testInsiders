import {useState, useCallback} from 'react';
import type {Tab} from '../types/tab';

const STORAGE_KEY = 'exonn-tabs-state';
const ACTIVE_KEY = 'exonn-tabs-active';
const VERSION_KEY = 'exonn-tabs-version';
const CURRENT_VERSION = '3';
const DEFAULT_TABS: Tab[] = [
    {id: 'p1', label: 'Pinned', url: '/pinned', icon: '/Vector.png', iconType: 'img', pinned: true},
    {id: '1', label: 'Dashboard', url: '/', icon: '/01 align center.png', iconType: 'img', pinned: false},
    {id: '2', label: 'Banking', url: '/banking', icon: '/fi-rs-bank.png', iconType: 'img', pinned: false},
    {id: '3', label: 'Telefonie', url: '/telefonie', icon: '/fi-rs-phone-call.png', iconType: 'img', pinned: false},
    {id: '4', label: 'Accounting', url: '/accounting', icon: '/fi-rs-user-add.png', iconType: 'img', pinned: false},
    {id: '5', label: 'Verkauf', url: '/verkauf', icon: '/fi-rs-shop.png', iconType: 'img', pinned: false},
    {id: '6', label: 'Statistik', url: '/statistik', icon: '/fi-rs-chart-pie.png', iconType: 'img', pinned: false},
    {id: '7', label: 'Post Office', url: '/post-office', icon: '/fi-rs-browser.png', iconType: 'img', pinned: false},
    {
        id: '8',
        label: 'Administration',
        url: '/administration',
        icon: '/fi-rs-settings.png',
        iconType: 'img',
        pinned: false
    },
    {id: '9', label: 'Help', url: '/help', icon: '/fi-rs-book-alt.png', iconType: 'img', pinned: false},
    {id: '10', label: 'Warenbestand', url: '/warenbestand', icon: '/fi-rs-box-alt.png', iconType: 'img', pinned: false},
    {
        id: '11',
        label: 'Auswahllisten',
        url: '/auswahllisten',
        icon: '/fi-rs-book-alt.png',
        iconType: 'img',
        pinned: false
    },
    {
        id: '12',
        label: 'Einkauf',
        url: '/einkauf',
        icon: '/fi-rs-shopping-cart-check.png',
        iconType: 'img',
        pinned: false
    },
    {id: '13', label: 'Rechnungen', url: '/rechnungen', icon: '/fi-rs-bank (2).png', iconType: 'img', pinned: false},
    {
        id: '14',
        label: 'Lagerverwaltung',
        url: '/lagerverwaltung',
        icon: '/fi-rs-cube.png',
        iconType: 'img',
        pinned: false
    },
];

function loadTabs(): Tab[] {
    try {
        const savedVersion = localStorage.getItem(VERSION_KEY);
        if (savedVersion !== CURRENT_VERSION) {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(ACTIVE_KEY);
            localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
            return DEFAULT_TABS;
        }
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch {
        void 0;
    }
    return DEFAULT_TABS;
}

function loadActiveId(tabs: Tab[]): string {
    try {
        const raw = localStorage.getItem(ACTIVE_KEY);
        if (raw && tabs.find(t => t.id === raw)) return raw;
    } catch {
        void 0;
    }
    return tabs.find(t => !t.pinned)?.id ?? tabs[0]?.id ?? '1';
}

export function useTabsState() {
    const [tabs, setTabsRaw] = useState<Tab[]>(() => loadTabs());
    const [activeId, setActiveIdRaw] = useState<string>(() => loadActiveId(loadTabs()));
    const setTabs = useCallback((updater: Tab[] | ((prev: Tab[]) => Tab[])) => {
        setTabsRaw(prev => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
                void 0;
            }
            return next;
        });
    }, []);
    const setActiveId = useCallback((id: string) => {
        setActiveIdRaw(id);
        try {
            localStorage.setItem(ACTIVE_KEY, id);
        } catch {
            void 0;
        }
    }, []);
    const closeTab = useCallback((id: string) => {
        setTabsRaw(prev => {
            if (prev.length <= 1) return prev;
            const next = prev.filter(t => t.id !== id);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
                void 0;
            }
            setActiveIdRaw(cur => {
                if (cur === id) {
                    const idx = prev.findIndex(t => t.id === id);
                    const newActive = next[Math.min(idx, next.length - 1)]?.id ?? next[0]?.id;
                    try {
                        localStorage.setItem(ACTIVE_KEY, newActive);
                    } catch {
                        void 0;
                    }
                    return newActive;
                }
                return cur;
            });
            return next;
        });
    }, []);
    const togglePin = useCallback((id: string) => {
        setTabs(prev => {
            const updated = prev.map(t => t.id === id ? {...t, pinned: !t.pinned} : t);
            const pinned = updated.filter(t => t.pinned);
            const unpinned = updated.filter(t => !t.pinned);
            return [...pinned, ...unpinned];
        });
    }, [setTabs]);
    const addTab = useCallback(() => {
        const newId = `t${Date.now()}`;
        const newTab: Tab = {
            id: newId,
            label: 'Neuer Tab',
            url: `/new-${newId}`,
            icon: '/01 align center.png',
            iconType: 'img',
            pinned: false
        };
        setTabs(prev => {
            const pinned = prev.filter(t => t.pinned);
            const unpinned = prev.filter(t => !t.pinned);
            return [...pinned, newTab, ...unpinned];
        });
        setActiveId(newId);
    }, [setTabs, setActiveId]);
    return {tabs, setTabs, activeId, setActiveId, closeTab, togglePin, addTab};
}
