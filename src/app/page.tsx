'use client';

import { useState } from 'react';
import Squares from '@/components/screens/S1/Squares';
import Header from '@/components/features/header';
import Menu from '@/components/features/menu';
import SocialMedia from '@/components/features/socialmedia';
import Snowglobe from '@/components/features/snowglobe';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '#', title: 'Hello World' },
  { label: 'About', ariaLabel: 'Learn about us', link: '#', title: 'About Me' },
  { label: 'Work', ariaLabel: 'View work', link: '#', title: 'My Work' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '#', title: 'Get in Touch' },
];

export default function Home() {
  const [headerTitle, setHeaderTitle] = useState('Hello World');

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Squares
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          borderColor="#450d72"
          hoverFillColor="#6c6b8e"
        />
      </div>

      <Menu items={menuItems} onItemClick={(title) => setHeaderTitle(title)} />

      <div className="relative z-10 flex flex-col items-center h-full pt-28 pb-8 px-8 pointer-events-none">
        <Header title={headerTitle} />

        <Snowglobe />

        <SocialMedia />
      </div>
    </div>
  );
}
