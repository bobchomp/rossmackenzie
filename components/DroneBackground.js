'use client';

import { useEffect, useState } from 'react';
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
];

export default function DroneBackground() {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    setSrc(PHOTOS[Math.floor(Math.random() * PHOTOS.length)]);
  }, []);

  return (
    <div className={`drone-background${src ? ' loaded' : ''}`}>
      {src && (
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
      )}
      <div className="drone-overlay" />
    </div>
  );
}
