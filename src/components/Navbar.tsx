import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
];

const Svg = {
  Sun: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 4V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 22v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 12h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.93 4.93l-1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.48 20.48l-1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.07 4.93l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.34 17.66l-1.41 1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  Moon: ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Menu: ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M4 6h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

const Navbar: React.FC = () => {
  const loc = useLocation();
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.background = light ? '#faf5ff' : '#1a0b2e';
    document.body.style.color = light ? '#1a0b2e' : '#f0e7ff';
  }, [light]);

  const isActive = (path: string) => path === loc.pathname;

  const styles: { [k: string]: React.CSSProperties } = {
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 24px',
      position: 'sticky',
      top: 16,
      zIndex: 60,
      margin: '0 20px',
      borderRadius: 20,
      boxShadow: light
        ? '0 10px 40px rgba(139, 92, 246, 0.08)'
        : '0 12px 50px rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(12px) saturate(120%)',
      WebkitBackdropFilter: 'blur(12px) saturate(120%)',
      border: light ? '1px solid rgba(139,92,246,0.1)' : '1px solid rgba(245,158,11,0.15)',
      background: light
        ? 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(250,245,255,0.95))'
        : 'linear-gradient(135deg, rgba(45,27,78,0.95), rgba(26,11,46,0.95))'
    },
    brand: { display: 'flex', gap: 14, alignItems: 'center', textDecoration: 'none', color: 'inherit' },
    logo: {
      width: 52,
      height: 52,
      borderRadius: 14,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 900,
      color: '#ffffff',
      background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
      boxShadow: light ? '0 8px 24px rgba(245,158,11,0.2)' : '0 8px 30px rgba(245,158,11,0.4)',
      fontSize: 18,
      letterSpacing: '-0.5px'
    },
    title: { lineHeight: 1.2 },
    subtitle: { fontSize: 13, color: light ? '#6b7280' : '#cbd5e1', marginTop: 2, fontWeight: 500 },
    nav: { display: 'flex', gap: 12, alignItems: 'center' },
    link: {
      textDecoration: 'none',
      padding: '10px 18px',
      borderRadius: 12,
      fontWeight: 600,
      color: light ? '#4b5563' : '#cbd5e1',
      transition: 'all 200ms ease',
      fontSize: 15,
      outline: 'none',
      display: 'inline-flex',
      alignItems: 'center'
    },
    active: {
      color: light ? '#7c3aed' : '#fbbf24',
      background: light ? 'rgba(139,92,246,0.08)' : 'rgba(245,158,11,0.12)',
      fontWeight: 700
    },
    toggle: {
      padding: '10px 16px',
      borderRadius: 12,
      border: 'none',
      cursor: 'pointer',
      background: light ? 'rgba(139,92,246,0.08)' : 'rgba(245,158,11,0.12)',
      color: light ? '#7c3aed' : '#fbbf24',
      fontWeight: 700,
      letterSpacing: '0.3px',
      transition: 'transform 160ms ease, background 200ms ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14
    },
    mobileButton: { 
      padding: 10, 
      borderRadius: 12, 
      background: light ? 'rgba(139,92,246,0.08)' : 'rgba(245,158,11,0.12)', 
      border: 'none', 
      cursor: 'pointer',
      color: light ? '#7c3aed' : '#fbbf24'
    },
    mobilePanel: {
      marginTop: 16,
      padding: 16,
      borderRadius: 16,
      boxShadow: light ? '0 16px 48px rgba(139,92,246,0.12)' : '0 16px 48px rgba(0,0,0,0.6)',
      background: light ? 'rgba(255,255,255,0.95)' : 'rgba(26,11,46,0.95)',
      border: light ? '1px solid rgba(139,92,246,0.1)' : '1px solid rgba(245,158,11,0.15)',
      backdropFilter: 'blur(12px)',
      margin: '0 20px'
    }
  };

  return (
    <div>
      <header style={styles.header} role="banner">
        <Link to="/" style={styles.brand} aria-label="Home">
          <div style={styles.logo}>SA</div>
          <div style={styles.title}>
            <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.3px' }}>Sahnawaz Alam</div>
            <div style={styles.subtitle}>Full Stack Developer</div>
          </div>
        </Link>

        <nav style={styles.nav} aria-label="Main navigation">
          {/* Desktop links */}
          <div className="nav-links" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {NAV_ITEMS.map(item => (
              <Link
                key={item.to}
                to={item.to}
                style={isActive(item.to) ? { ...styles.link, ...styles.active } : styles.link}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'translateY(0)')}
              >
                {item.label}
              </Link>
            ))}

            <button
              onClick={() => setLight(l => !l)}
              aria-label="Toggle theme"
              style={styles.toggle}
              onMouseDown={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(0.96)')}
              onMouseUp={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
            >
              <span aria-hidden>{light ? <Svg.Moon size={17} /> : <Svg.Sun size={17} />}</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{light ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          {/* Mobile controls */}
          <div className="mobile-controls" style={{ display: 'none', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setLight(l => !l)}
              aria-label="Toggle theme"
              style={styles.mobileButton}
            >
              {light ? <Svg.Moon size={18} /> : <Svg.Sun size={18} />}
            </button>

            <button
              onClick={() => setOpen(o => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              style={styles.mobileButton}
            >
              <Svg.Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile panel */}
      {open && (
        <div style={styles.mobilePanel} role="menu" aria-label="Mobile menu">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {NAV_ITEMS.map(it => (
              <Link
                key={it.to}
                to={it.to}
                onClick={() => setOpen(false)}
                style={isActive(it.to) ? { ...styles.link, ...styles.active } : styles.link}
              >
                {it.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-controls { display: flex !important; }
        }

        a[aria-label="Home"]:focus, a[role="link"]:focus, button:focus {
          outline: 2px solid ${light ? 'rgba(139,92,246,0.2)' : 'rgba(245,158,11,0.3)'};
          outline-offset: 3px;
        }

        a { color: inherit; }
      `}</style>
    </div>
  );
};

export default Navbar;