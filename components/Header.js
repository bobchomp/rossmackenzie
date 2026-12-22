'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <span className="site-name">Ross Mackenzie</span>
        <nav className="site-nav">
          <Link className="pill" href="/projects">My projects</Link>
          <button className="pill" type="button" onClick={() => setOpen(true)}>
            Contact me
          </button>
        </nav>
      </header>

      <div
        className={`modal-overlay${open ? ' open' : ''}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div className="modal-card">
          <button
            className="modal-close"
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            &times;
          </button>
          <h2>Ross Mackenzie</h2>
          <a href="mailto:info@rossmackenzie.co.uk">info@rossmackenzie.co.uk</a>
        </div>
      </div>
    </>
  );
}
