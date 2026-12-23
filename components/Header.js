'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!contactOpen && !menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setContactOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [contactOpen, menuOpen]);

  return (
    <>
      <header className="site-header">
        <span className="site-name">Ross Mackenzie</span>

        <nav className="site-nav">
          <Link className="pill" href="/projects">My projects</Link>
          <button className="pill" type="button" onClick={() => setContactOpen(true)}>
            Contact me
          </button>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        className={`menu-overlay${menuOpen ? ' open' : ''}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="menu-drawer">
          <button
            className="menu-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            &times;
          </button>
          <Link className="pill" href="/projects" onClick={() => setMenuOpen(false)}>
            My projects
          </Link>
          <button
            className="pill"
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setContactOpen(true);
            }}
          >
            Contact me
          </button>
        </div>
      </div>

      <div
        className={`modal-overlay${contactOpen ? ' open' : ''}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) setContactOpen(false);
        }}
      >
        <div className="modal-card">
          <button
            className="modal-close"
            type="button"
            aria-label="Close"
            onClick={() => setContactOpen(false)}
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
