'use client';

import React from 'react';
import Shuffle from './Shuffle';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <div className="flex items-center justify-center pointer-events-auto">
      <Shuffle
        key={title}
        text={title}
        tag="h1"
        shuffleDirection="right"
        duration={0.35}
        animationMode="evenodd"
        shuffleTimes={1}
        ease="power3.out"
        stagger={0.03}
        threshold={0.1}
        triggerOnce={true}
        triggerOnHover
        respectReducedMotion={true}
        loop={false}
        loopDelay={0}
        style={{
          color: '#F7F9FB',
          textShadow: '0 0 40px rgba(139, 109, 255, 0.3)',
        }}
      />
    </div>
  );
}
