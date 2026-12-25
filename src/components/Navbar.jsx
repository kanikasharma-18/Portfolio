import { useState, useEffect, useRef, useCallback } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ x: 0, width: 0, ready: false });

  const headerRef = useRef(null);
  const linkRefs = useRef(new Map());
  const listRef = useRef(null);
  const menuButtonRef = useRef(null);
  const scrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  const updateIndicator = useCallback((id) => {
    const listEl = listRef.current;
    const linkEl = linkRefs.current.get(id);
    if (!listEl || !linkEl) return;

    const listRect = listEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();

    if (linkRect.width === 0) return;

    setIndicatorStyle({
      x: linkRect.left - listRect.left,
      width: linkRect.width,
      ready: true,
    });
  }, []);

  // Measure sliding indicator on active change, resize, and font load
  useEffect(() => {
    updateIndicator(activeSection);

    const handleResize = () => updateIndicator(activeSection);
    window.addEventListener('resize', handleResize, { passive: true });

    let resizeObserver;
    if (listRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateIndicator(activeSection));
      resizeObserver.observe(listRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateIndicator(activeSection));
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [activeSection, updateIndicator]);

  // Scroll-aware header surface elevation & robust scrollspy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (scrollLockRef.current) return;

      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      if (scrollY + winHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const probeLine = scrollY + Math.min(260, winHeight * 0.34);
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probeLine) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  // Close mobile menu on Escape, outside click, or desktop resize
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setIsMenuOpen(false);

    // Briefly lock scrollspy while smooth scrolling to avoid flicker across sections
    scrollLockRef.current = true;
    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = setTimeout(() => {
      scrollLockRef.current = false;
    }, 700);

    const element = document.getElementById(id);
    if (element) {
      const prefersReducedMotion = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isScrolled ? ' is-scrolled' : ''}${isMenuOpen ? ' is-menu-open' : ''}`}
    >
      <div className="site-header-bar">
        <a
          href="#about"
          className="cursor-target site-brand"
          onClick={(event) => handleNavClick(event, 'about')}
          aria-label="Kanika Sharma — Back to top"
        >
          <span className="site-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
              <path
                d="M7 5v14M7 12.5 13.5 6M10.5 9.5 16.5 19"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="site-brand-name">Kanika Sharma</span>
        </a>

        <nav className="site-nav-desktop" aria-label="Main Navigation">
          <ul ref={listRef} className="site-nav-list">
            <li
              className={`site-nav-indicator${indicatorStyle.ready ? ' is-visible' : ''}`}
              aria-hidden="true"
              style={{
                width: `${indicatorStyle.width}px`,
                transform: `translate3d(${indicatorStyle.x}px, 0, 0)`,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="site-nav-item">
                  <a
                    ref={(node) => {
                      if (node) linkRefs.current.set(item.id, node);
                      else linkRefs.current.delete(item.id);
                    }}
                    href={`#${item.id}`}
                    className={`cursor-target site-nav-link${isActive ? ' is-active' : ''}`}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="site-nav-dot" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header-actions">
          <a
            href="#contact"
            className="cursor-target site-nav-cta"
            onClick={(event) => handleNavClick(event, 'contact')}
          >
            <span>Get in Touch</span>
            <svg
              className="site-nav-cta-arrow"
              viewBox="0 0 16 16"
              width="13"
              height="13"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="cursor-target site-menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-site-menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="site-menu-icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-site-menu"
        className={`site-mobile-drawer${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isMenuOpen}
      >
        <ul className="site-mobile-list">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`site-mobile-link${isActive ? ' is-active' : ''}`}
                  tabIndex={isMenuOpen ? 0 : -1}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, item.id)}
                >
                  <span className="site-mobile-index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="site-mobile-label">{item.label}</span>
                  {isActive && <span className="site-mobile-active-dot" aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
