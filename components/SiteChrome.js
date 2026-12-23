'use client';

import { useState } from 'react';
import DroneBackground from './DroneBackground';
import Header from './Header';

export default function SiteChrome({ children }) {
  const [ready, setReady] = useState(false);

  return (
    <>
      <DroneBackground onFirstLoad={() => setReady(true)} />
      <div className={`page-content${ready ? ' ready' : ''}`}>
        <Header />
        {children}
      </div>
    </>
  );
}
