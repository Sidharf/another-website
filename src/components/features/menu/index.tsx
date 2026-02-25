'use client';

import React from 'react';
import StaggeredMenu, {
  type StaggeredMenuItem,
} from './StaggeredMenu';

const socialItems = [
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'GitHub', link: 'https://github.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' },
];

interface MenuProps {
  items: (StaggeredMenuItem & { title?: string })[];
  onItemClick?: (title: string) => void;
}

export default function Menu({ items, onItemClick }: MenuProps) {
  return (
    <StaggeredMenu
      position="right"
      items={items}
      socialItems={socialItems}
      displaySocials
      displayItemNumbering
      menuButtonColor="#ffffff"
      openMenuButtonColor="#111"
      changeMenuColorOnOpen
      colors={['#B19EEF', '#5227FF']}
      accentColor="#8B6DFF"
      isFixed
      onItemClick={(item, idx) => {
        const menuItem = items[idx];
        if (onItemClick && menuItem?.title) {
          onItemClick(menuItem.title);
        }
      }}
    />
  );
}
