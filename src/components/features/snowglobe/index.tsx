'use client';

import dynamic from 'next/dynamic';

const SnowGlobeScene = dynamic(() => import('./SnowGlobeScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary-2 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function Snowglobe() {
  return (
    <div className="flex-1 flex items-center justify-center w-full max-w-[500px] max-h-[500px] aspect-square mx-auto pointer-events-auto">
      <SnowGlobeScene />
    </div>
  );
}
