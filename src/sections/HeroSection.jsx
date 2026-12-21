import React, { useEffect, useState } from 'react';
import { serverConfig } from '../config/serverConfig';
import { HeroCyberCanvas } from '../components/HeroCyberCanvas';
import {
  Download,
  Trophy,
  Sparkles,
  Users,
  Crosshair,
  Shield,
  Radio,
  ChevronRight,
  Flame,
  Crown
} from 'lucide-react';

export const HeroSection = ({ liveData }) => {
  const srv = liveData?.server || {};
  const version = srv.version || 'v1.6.51';
  const totalUsers = srv.total_users ?? 8;
  const totalKills = srv.total_kills ?? 14;
  const totalClans = srv.total_clans ?? 0;
  const leader = (liveData?.ranking_kills || [])[0] || null;

  const featuredShowcase = [
    {
      badge: 'MÍTICA · ECLIPSE IMPERIAL',
      title: 'M4A1 Eclipse Imperial',
      subtitle: 'Cristal violeta brillante y emblema del lobo dorado.',
      image: '/assets/designs/3150.png',
      accent: '#a855f7'
    },
    {
      badge: 'LEGENDARIA · MOCHILA',
      title: 'Alas de Demonio',
      subtitle: 'Rojo sangre en equipo Rojo · Violeta abismal en Azul.',
      image: '/assets/designs/13010.png',
      accent: '#f43f5e'
    },
    {
      badge: 'ÉPICA · SERIE TRUENO',
      title: 'FANAS AT Trueno',
      subtitle: 'Acero de tormenta con chispas eléctricas en cada disparo.',
      image: '/assets/designs/3062.png',
      accent: '#00f0ff'
    },
    {
      badge: 'LEGENDARIA · ROYAL',
      title: 'XEM-8 Legend Royal',
      subtitle: 'Acabado oro antiguo mate con chasis táctico negro.',
      image: '/assets/designs/3080.png',
      accent: '#f59e0b'
    }
  ];

  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % featuredShowcase.length);
    }, 4200);
    return () => clearInterval(id);
  }, [featuredShowcase.length]);

  const currentItem = featuredShowcase[slideIdx];

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--nav-height) + 34px)',
        paddingBottom: '64px',
        overflow: 'hidden',
        backgroundColor: '#02040a'
      }}
    >
      {/* Looping Cinematic Animated Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/hero_neo_battlefield.jpg"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.52,
          filter: 'saturate(1.18) contrast(1.08)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      >
        <source src="/assets/hero_loop.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Vignette & Neon Gradients */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 70% at 72% 45%, rgba(0, 102, 255, 0.22) 0%, rgba(2, 4, 12, 0.78) 65%, #02040a 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(2, 4, 12, 0.92) 0%, rgba(2, 4, 12, 0.65) 48%, rgba(2, 4, 12, 0.35) 100%), linear-gradient(180deg, rgba(2, 4, 12, 0.75) 0%, transparent 25%, transparent 78%, #02040a 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Real-Time Interactive Cyber Sparks, Streaks & Radar Canvas */}
      <HeroCyberCanvas />

      {/* Main Asymmetric Cyber-Esports Command Layout */}
      <div className="container" style={{ position: 'relative', zIndex: 4 }}>
        <div className="hero-split-grid">
          {/* LEFT COLUMN: Command Title, CTAs & Live Counters */}
          <div className="hero-left-col">
            {/* Live Server Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.5)',
                  fontFamily: 'var(--font-tactical)',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  color: '#34d399'
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    animation: 'pulse-dot 1.8s infinite'
                  }}
                />
                ONLINE 24/7
              </span>
              <a
                href="#actualizaciones"
                style={{
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(0, 240, 255, 0.12)',
                  border: '1px solid rgba(0, 240, 255, 0.4)',
                  fontFamily: 'var(--font-tactical)',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#00f0ff'
                }}
              >
                <Flame size={13} />
                <span>PARCHE {version} · CRYHP SUAVE</span>
              </a>
            </div>

            {/* Brand Emblem + Giant Futuristic Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
              <img
                src={serverConfig.logoUrl}
                alt="WolfTeam LATAM"
                style={{
                  width: '54px',
                  height: '54px',
                  objectFit: 'contain',
                  filter: 'var(--glow-logo)'
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-tactical)',
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  letterSpacing: '0.22em',
                  color: '#94a3b8'
                }}
              >
                WOLFTEAM LATAM · TEMPORADA 1
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.35rem, 5.4vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.04,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '18px',
                textShadow: '0 0 40px rgba(0, 102, 255, 0.45)'
              }}
            >
              DOMINA LA{' '}
              <span className="text-gradient-blue" style={{ display: 'block' }}>
                ARENA LATAM
              </span>
            </h1>

            <p
              style={{
                maxWidth: '580px',
                color: '#cbd5e1',
                fontSize: 'clamp(1rem, 1.5vw, 1.12rem)',
                lineHeight: 1.72,
                marginBottom: '28px'
              }}
            >
              Transforma tu estilo entre <strong>soldado táctico</strong> y <strong>lobo letal</strong>. Compite en el ranking oficial en vivo, funda tu clan y equipa skins exclusivas con actualizaciones automáticas.
            </p>

            {/* Primary Dual CTAs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '28px'
              }}
            >
              <a
                href={serverConfig.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '16px 34px', fontSize: '1.1rem' }}
                id="hero-download-btn"
              >
                <Download size={20} strokeWidth={2.6} />
                <span>DESCARGAR GRATIS</span>
              </a>

              <a
                href="#ranking"
                className="btn-secondary"
                style={{ padding: '15px 26px', fontSize: '1.02rem' }}
                id="hero-ranking-btn"
              >
                <Trophy size={18} color="#00f0ff" />
                <span>VER RANKING EN VIVO</span>
              </a>
            </div>

            {/* Clean Live Community Counters (Zero technical/infra jargon) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '12px',
                maxWidth: '540px'
              }}
            >
              <div
                style={{
                  background: 'rgba(8, 15, 32, 0.78)',
                  border: '1px solid rgba(0, 240, 255, 0.24)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tactical)', fontWeight: 700, letterSpacing: '0.1em' }}>
                  <Users size={13} color="#00f0ff" />
                  <span>SOLDADOS</span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                  {Number(totalUsers).toLocaleString('es-VE')}
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(8, 15, 32, 0.78)',
                  border: '1px solid rgba(168, 85, 247, 0.28)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tactical)', fontWeight: 700, letterSpacing: '0.1em' }}>
                  <Crosshair size={13} color="#a855f7" />
                  <span>BAJAS</span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 900, color: '#fff', marginTop: '2px' }}>
                  {Number(totalKills).toLocaleString('es-VE')}
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(8, 15, 32, 0.78)',
                  border: '1px solid rgba(245, 158, 11, 0.28)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tactical)', fontWeight: 700, letterSpacing: '0.1em' }}>
                  <Shield size={13} color="#f59e0b" />
                  <span>CLANES</span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', fontWeight: 900, color: '#fbbf24', marginTop: '4px' }}>
                  {totalClans > 0 ? totalClans : 'T1 ABIERTA'}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Holographic Armory & Leader HUD Card */}
          <div className="hero-right-col">
            <div
              className="hud-panel"
              style={{
                padding: '24px',
                borderColor: `${currentItem.accent}66`,
                boxShadow: `0 24px 60px rgba(0, 0, 0, 0.78), 0 0 42px ${currentItem.accent}28`,
                transition: 'border-color 0.5s ease, box-shadow 0.5s ease'
              }}
            >
              {/* Top Showcase Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    background: `${currentItem.accent}20`,
                    border: `1px solid ${currentItem.accent}70`,
                    color: currentItem.accent,
                    fontFamily: 'var(--font-tactical)',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em'
                  }}
                >
                  <Sparkles size={13} />
                  <span>{currentItem.badge}</span>
                </span>
                <span style={{ fontFamily: 'var(--font-tactical)', fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                  ARSENAL EXCLUSIVO
                </span>
              </div>

              {/* Floating Holographic Weapon Pedestal */}
              <div
                style={{
                  position: 'relative',
                  height: '205px',
                  borderRadius: '14px',
                  background: `radial-gradient(ellipse at 50% 65%, ${currentItem.accent}35 0%, rgba(5, 10, 24, 0.85) 72%)`,
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  marginBottom: '16px'
                }}
              >
                <img
                  key={currentItem.title}
                  src={currentItem.image}
                  alt={currentItem.title}
                  style={{
                    maxHeight: '165px',
                    maxWidth: '88%',
                    objectFit: 'contain',
                    filter: `drop-shadow(0 14px 26px ${currentItem.accent}66)`,
                    animation: 'subtle-float 4s ease-in-out infinite'
                  }}
                />
                {/* Slide Dots */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '7px'
                  }}
                >
                  {featuredShowcase.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Ver ${item.title}`}
                      style={{
                        width: idx === slideIdx ? '24px' : '8px',
                        height: '6px',
                        borderRadius: '9999px',
                        border: 'none',
                        cursor: 'pointer',
                        background: idx === slideIdx ? currentItem.accent : 'rgba(255,255,255,0.25)',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>
              </div>

              <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{currentItem.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                {currentItem.subtitle}
              </p>

              {/* Current #1 Leader Mini Card */}
              {leader && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.35)',
                    marginBottom: '14px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Crown size={20} color="#f59e0b" />
                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#fbbf24', fontFamily: 'var(--font-tactical)', fontWeight: 800, letterSpacing: '0.12em' }}>
                        LÍDER ACTUAL #1 KILLS
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.98rem', color: '#fff' }}>
                        {leader.callsign}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem', color: '#00f0ff' }}>
                      {leader.kills} KILLS
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      K/D {Number(leader.kd || 0).toFixed(2)}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Quick Link */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.8rem', color: '#34d399', fontFamily: 'var(--font-tactical)', fontWeight: 700 }}>
                  <Radio size={14} />
                  <span>3 CANALES ACTIVOS · WINDOWS PC</span>
                </div>
                <a
                  href="#actualizaciones"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: '#00f0ff',
                    fontFamily: 'var(--font-tactical)',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    textDecoration: 'none',
                    letterSpacing: '0.08em'
                  }}
                >
                  <span>VER ARSENAL</span>
                  <ChevronRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Split Layout */}
      <style>{`
        .hero-split-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: 44px;
          align-items: center;
        }
        @media (max-width: 980px) {
          .hero-split-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
