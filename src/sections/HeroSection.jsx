import React from 'react';
import { Logo } from '../components/Logo';
import { serverConfig } from '../config/serverConfig';
import { Download, Trophy, Monitor, Sparkles, Users, Crosshair, Shield, Activity } from 'lucide-react';

export const HeroSection = ({ liveData }) => {
  const srv = liveData?.server || {};
  const version = srv.version || 'v1.6.51';
  const totalUsers = srv.total_users ?? 8;
  const totalKills = srv.total_kills ?? 14;
  const totalClans = srv.total_clans ?? 0;

  const hudStats = [
    { icon: Activity, label: 'Estado', value: srv.online !== false ? 'ONLINE 24/7' : 'REVISANDO', accent: '#10b981' },
    { icon: Users, label: 'Soldados', value: Number(totalUsers).toLocaleString('es-VE'), accent: '#00f0ff' },
    { icon: Crosshair, label: 'Bajas Totales', value: Number(totalKills).toLocaleString('es-VE'), accent: '#a855f7' },
    { icon: Shield, label: 'Clanes', value: totalClans > 0 ? String(totalClans) : 'T1 ABIERTA', accent: '#f59e0b' },
    { icon: Sparkles, label: 'Parche Activo', value: version, accent: '#38bdf8' }
  ];

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 'calc(var(--nav-height) + 46px)',
        paddingBottom: '74px',
        overflow: 'hidden',
        backgroundImage: `url('/assets/hero_neo_battlefield.jpg')`,
        backgroundPosition: 'center center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dramatic Cinematic Vignette & Cyber Nebula Overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 75% 65% at 50% 40%, rgba(4, 10, 26, 0.42) 0%, rgba(2, 4, 12, 0.88) 82%, #02040a 100%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(2, 4, 12, 0.72) 0%, rgba(2, 4, 12, 0.18) 45%, #02040a 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Animated Cyber Scan Beam */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '22%',
          background: 'linear-gradient(180deg, transparent, rgba(0, 240, 255, 0.08), transparent)',
          animation: 'scan-beam 7s ease-in-out infinite',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
        {/* Futuristic Live Patch Pill */}
        <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '26px' }}>
          <a
            href="#actualizaciones"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 20px',
              background: 'rgba(6, 12, 28, 0.84)',
              border: '1px solid rgba(0, 240, 255, 0.42)',
              borderRadius: '9999px',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 0 28px rgba(0, 102, 255, 0.3)'
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 12px #10b981',
                animation: 'pulse-dot 1.8s infinite'
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-tactical)',
                fontSize: '0.88rem',
                fontWeight: 800,
                letterSpacing: '0.13em',
                color: '#ffffff'
              }}
            >
              NUEVO PARCHE <span style={{ color: '#00f0ff' }}>{version}</span> · CRYHP SUAVE + ARSENAL ECLIPSE IMPERIAL
            </span>
          </a>
        </div>

        {/* Floating Protagonist Logo with Holographic Halo */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '18px',
            animation: 'subtle-float 5.5s ease-in-out infinite'
          }}
        >
          <Logo size="hero" showSubtitle={true} />
        </div>

        {/* High-Impact Futuristic Slogan */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 4.2vw, 3.2rem)',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.09em',
            marginBottom: '14px',
            textShadow: '0 0 34px rgba(0, 102, 255, 0.55)'
          }}
        >
          <span className="text-gradient-blue">{serverConfig.slogan}</span>
        </h1>

        <p
          style={{
            maxWidth: '720px',
            margin: '0 auto 34px auto',
            color: '#cbd5e1',
            fontSize: 'clamp(1rem, 1.7vw, 1.15rem)',
            lineHeight: 1.72,
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)'
          }}
        >
          El FPS táctico más frenético de Latinoamérica renace con <strong>ranking oficial en vivo</strong>, guerra de clanes, skins míticas exclusivas y <strong>Launcher NEO con auto-actualizador</strong>.
        </p>

        {/* Primary Dual CTAs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '42px'
          }}
        >
          <a
            href={serverConfig.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '17px 38px', fontSize: '1.16rem' }}
            id="hero-download-btn"
          >
            <Download size={21} strokeWidth={2.6} />
            <span>DESCARGAR {version}</span>
          </a>

          <a
            href="#ranking"
            className="btn-secondary"
            style={{ padding: '16px 30px', fontSize: '1.08rem' }}
            id="hero-ranking-btn"
          >
            <Trophy size={19} color="#00f0ff" />
            <span>VER RANKING EN VIVO</span>
          </a>
        </div>

        {/* Live Futuristic Telemetry HUD Strip */}
        <div
          className="hud-panel"
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            padding: '20px 24px'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '16px',
              marginBottom: '16px'
            }}
          >
            {hudStats.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.label}
                  style={{
                    background: 'rgba(6, 12, 26, 0.72)',
                    border: `1px solid ${st.accent}33`,
                    borderRadius: '10px',
                    padding: '12px 14px',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-tactical)', fontWeight: 700 }}>
                    <Icon size={14} color={st.accent} />
                    <span>{st.label}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.08rem', color: st.accent, marginTop: '4px' }}>
                    {st.value}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.06)',
              color: '#cbd5e1',
              fontSize: '0.86rem'
            }}
          >
            <Monitor size={15} color="#00f0ff" />
            <span>
              <strong>Windows PC · Instalador directo .exe</strong> con Launcher NEO, creación de cuenta gratuita y parches automáticos.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
