'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const PHOTOS = [
  '/drone-photos/DJI_0040.JPG',
  '/drone-photos/DJI_0060.JPG',
  '/drone-photos/DJI_0092.JPG',
  '/drone-photos/DJI_0094.JPG',
  '/drone-photos/DJI_0102.JPG',
  '/drone-photos/DJI_0153.JPG',
  '/drone-photos/DJI_0155.JPG',
  '/drone-photos/DJI_0229.JPG',
  '/drone-photos/DJI_0304.JPG',
  '/drone-photos/DJI_0322.JPG',
  '/drone-photos/DJI_0334.JPG',
  '/drone-photos/DJI_0353.JPG',
  '/drone-photos/DJI_0412.JPG',
  '/drone-photos/DJI_0432.JPG',
  '/drone-photos/DJI_0450.JPG',
];

const SWITCH_INTERVAL_MS = 8000;

function pickRandom(exclude) {
  if (PHOTOS.length <= 1) return PHOTOS[0];
  let next = exclude;
  while (next === exclude) {
    next = PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
  }
  return next;
}

export default function DroneBackground({ onFirstLoad }) {
  const [layers, setLayers] = useState([
    { src: null, ready: false },
    { src: null, ready: false },
  ]);
  const [active, setActive] = useState(0);
  const activeSrcRef = useRef(null);
  const firstLoadFired = useRef(false);

  useEffect(() => {
    const first = pickRandom(null);
    activeSrcRef.current = first;
    setLayers([{ src: first, ready: false }, { src: null, ready: false }]);
    setActive(0);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((currentActive) => {
        const inactive = currentActive === 0 ? 1 : 0;
        const next = pickRandom(activeSrcRef.current);
        activeSrcRef.current = next;
        setLayers((prev) => {
          const copy = [...prev];
          copy[inactive] = { src: next, ready: false };
          return copy;
        });
        return currentActive;
      });
    }, SWITCH_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  function handleLoad(index) {
    setLayers((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], ready: true };
      return copy;
    });
    setActive(index);

    if (!firstLoadFired.current) {
      firstLoadFired.current = true;
      onFirstLoad?.();
    }
  }

  return (
    <div className="drone-background">
      {layers.map((layer, i) =>
        layer.src ? (
          <Image
            key={i}
            src={layer.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            className={`drone-layer${i === active && layer.ready ? ' visible' : ''}`}
            onLoad={() => handleLoad(i)}
          />
        ) : null
      )}
      <div className="drone-overlay" />
    </div>
  );
}
