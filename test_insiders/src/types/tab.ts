export interface Tab {
    id: string;
    label: string;
    url: string;
    icon: string;
    iconType: 'img' | 'emoji';
    pinned: boolean;
}
