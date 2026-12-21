import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { serverConfig } from '../config/serverConfig';
import { Download, Menu, X, Shield } from 'lucide-react';

export const Navbar = ({ liveData }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isOnline = liveData?.server?.online !== false;
  const version = liveData?.server?.version || 'v1.6.51';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'INICIO', href: '#hero' },
    { label: 'RANKING', href: '#ranking' },
    { label: 'CLANES', href: '#clanes' },
    { label: 'NOVEDADES', href: '#actualizaciones' },
    { label: 'MOMENTOS', href: '#momentos' },
    { label: 'CÓMO JUGAR', href: '#como-jugar' }
  ];

  const handleLinkClick = () => setMobileMenuOpen(false);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        backgroundColor: isScrolled ? 'rgba(3, 6, 16, 0.9)' : 'rgba(3, 6, 16, 0.38)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: isScrolled
          ? '1px solid rgba(0, 240, 255, 0.28)'
          : '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: isScrolled ? '0 12px 34px rgba(0, 0, 0, 0.7)' : 'none'
      }}
    >
      <div
        className="container"
        style={{
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}
      >
        {/* Brand Logo + Live Status Chip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <a href="#hero" style={{ textDecoration: 'none' }} aria-label="WolfTeam LATAM Inicio">
            <Logo size="small" showSubtitle={false} />
          </a>
          <div
            className="nav-status-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '4px 10px',
              borderRadius: '9999px',
              background: isOnline ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
              border: `1px solid ${isOnline ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'}`,
              fontFamily: 'var(--font-tactical)',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.1em',
              color: isOnline ? '#34d399' : '#f87171'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: isOnline ? '#10b981' : '#ef4444',
                boxShadow: isOnline ? '0 0 8px #10b981' : '0 0 8px #ef4444',
                animation: 'pulse-dot 1.8s infinite'
              }}
            />
            <span>{isOnline ? `ONLINE · ${version}` : 'OFFLINE'}</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px'
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-tactical)',
                fontSize: '0.96rem',
                fontWeight: 700,
                letterSpacing: '0.09em',
                textDecoration: 'none',
                transition: 'color 0.2s ease, text-shadow 0.2s ease',
                padding: '8px 0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--blue-neon)';
                e.currentTarget.style.textShadow = '0 0 12px rgba(0, 240, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.textShadow = 'none';
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            href={serverConfig.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              padding: '9px 20px',
              fontSize: '0.9rem',
              borderRadius: '8px',
              gap: '8px'
            }}
            aria-label="Descargar cliente WolfTeam LATAM"
          >
            <Download size={15} strokeWidth={2.5} />
            <span>DESCARGAR</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          style={{
            display: 'none',
            background: 'rgba(12, 22, 42, 0.85)',
            border: '1px solid rgba(0, 240, 255, 0.4)',
            color: 'var(--blue-neon)',
            padding: '8px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--nav-height)',
            left: 0,
            width: '100%',
            height: 'calc(100vh - var(--nav-height))',
            background: 'rgba(3, 6, 16, 0.98)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(0, 240, 255, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            padding: '28px 24px',
            gap: '18px',
            zIndex: 999,
            overflowY: 'auto'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              style={{
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-tactical)',
                fontSize: '1.35rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            href={serverConfig.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="btn-primary"
            style={{ marginTop: '12px', padding: '16px', width: '100%' }}
          >
            <Download size={20} />
            <span>DESCARGAR {version}</span>
          </a>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '18px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Shield size={14} color="var(--blue-neon)" />
            <span>WolfTeam LATAM · Windows PC · {version}</span>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1060px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
        @media (max-width: 520px) {
          .nav-status-pill {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
