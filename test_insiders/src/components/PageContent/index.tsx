import React from 'react';
import {useLocation} from 'react-router-dom';

const pageConfig: Record<string, { title: string; emoji: string; color: string; description: string }> = {
    '/': {
        title: 'Dashboard',
        emoji: '🏠',
        color: '#6366f1',
        description: 'Welcome to your dashboard. Here you can see an overview of all your data.'
    },
    '/analytics': {
        title: 'Analytics',
        emoji: '📊',
        color: '#8b5cf6',
        description: 'Deep dive into your metrics and track performance over time.'
    },
    '/projects': {
        title: 'Projects',
        emoji: '📁',
        color: '#06b6d4',
        description: 'Manage all your active and archived projects in one place.'
    },
    '/messages': {
        title: 'Messages',
        emoji: '💬',
        color: '#10b981',
        description: 'Your inbox and conversations with team members.'
    },
    '/calendar': {
        title: 'Calendar',
        emoji: '📅',
        color: '#f59e0b',
        description: 'Schedule meetings, deadlines, and events.'
    },
    '/settings': {
        title: 'Settings',
        emoji: '⚙️',
        color: '#64748b',
        description: 'Configure your account preferences and app settings.'
    },
    '/profile': {
        title: 'Profile',
        emoji: '👤',
        color: '#ec4899',
        description: 'Manage your personal information and avatar.'
    },
    '/reports': {title: 'Reports', emoji: '📋', color: '#14b8a6', description: 'Generate and export detailed reports.'},
    '/billing': {
        title: 'Billing',
        emoji: '💳',
        color: '#f97316',
        description: 'Manage your subscription and payment methods.'
    },
};
import {
    pageContentStyle,
    pageContentCardStyle,
    getBackgroundGradientStyle,
    pageContentEmojiStyle,
    pageContentTitleStyle,
    pageContentDescStyle,
    pageContentStatsStyle,
    pageContentStatStyle,
    pageContentStatValueStyle,
    pageContentStatLabelStyle,
} from './styles';

export const PageContent: React.FC = () => {
    const {pathname} = useLocation();
    const page = pageConfig[pathname];

    if (!page) {
        return (
            <>
                <div style={pageContentStyle}>
                    <div style={pageContentCardStyle}>
                        <div style={getBackgroundGradientStyle('var(--accent)')}/>
                        <div style={pageContentEmojiStyle}>🌐</div>
                        <h1 style={pageContentTitleStyle}>New Tab</h1>
                        <p style={pageContentDescStyle}>This is a new tab. Start browsing or search the web.</p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div style={pageContentStyle}>
                <div style={pageContentCardStyle}>
                    <div style={getBackgroundGradientStyle(page.color)}/>
                    <div style={pageContentEmojiStyle}>{page.emoji}</div>
                    <h1 style={pageContentTitleStyle}>{page.title}</h1>
                    <p style={pageContentDescStyle}>{page.description}</p>
                    <div style={pageContentStatsStyle}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={pageContentStatStyle}>
                                <div style={pageContentStatValueStyle(page.color)}>{i * 142 + 234}</div>
                                <div style={pageContentStatLabelStyle}>Metric {i}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};
