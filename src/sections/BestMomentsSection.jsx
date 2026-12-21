import React, { useState } from 'react';
import { Play, Film, ExternalLink, Sparkles, X, Video } from 'lucide-react';
import { serverConfig } from '../config/serverConfig';
import { Reveal } from '../components/Reveal';

export const BestMomentsSection = () => {
  const [filter, setFilter] = useState('Todos');
  const [activeClip, setActiveClip] = useState(null);

  const highlights = serverConfig.highlights || [];
  const categories = ['Todos', 'Combate Lobo', 'Arsenal & Skins', 'Headshots & Rachas'];

  const visibleClips =
    filter === 'Todos' ? highlights : highlights.filter((h) => h.category === filter);

  return (
    <section
      id="momentos"
      className="section-wrapper"
      style={{
        background: 'linear-gradient(180deg, rgba(4, 8, 18, 0.25) 0%, rgba(10, 16, 36, 0.75) 50%, rgba(4, 8, 18, 0.25) 100%)'
      }}
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              <span>ESPORTS MEDIA HUB · CLIPS &amp; CAPTURAS</span>
            </div>
            <h2 className="section-title">
              MEJORES <span className="text-gradient-cyber">MOMENTOS</span> DEL JUEGO
            </h2>
            <p className="section-description">
              Revive las jugadas más intensas de la comunidad, showcases de armas míticas y combates de lobos. Síguenos en TikTok y envía tus mejores clips para aparecer aquí.
            </p>
          </div>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={60}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '36px'
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cyber-pill ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Highlights Grid */}
        <div className="grid-2" style={{ marginBottom: '40px' }}>
          {visibleClips.map((clip, idx) => (
            <Reveal key={clip.id} delay={idx * 90} direction="scale">
              <div
                className="tactical-card"
                onClick={() => setActiveClip(clip)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveClip(clip);
                }}
                style={{
                  padding: 0,
                  cursor: 'pointer',
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                  <img
                    src={clip.image}
                    alt={clip.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(3, 6, 16, 0.94) 4%, rgba(3, 6, 16, 0.25) 55%, rgba(3, 6, 16, 0.35) 100%)'
                    }}
                  />

                  {/* Top Tags */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      right: '14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        background: 'rgba(4, 10, 24, 0.85)',
                        border: '1px solid rgba(0, 240, 255, 0.45)',
                        color: 'var(--blue-neon)',
                        fontFamily: 'var(--font-tactical)',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        letterSpacing: '0.12em'
                      }}
                    >
                      {clip.tag}
                    </span>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(168, 85, 247, 0.3)',
                        border: '1px solid rgba(168, 85, 247, 0.5)',
                        color: '#e9d5ff',
                        fontFamily: 'var(--font-tactical)',
                        fontSize: '0.74rem',
                        fontWeight: 800
                      }}
                    >
                      {clip.duration}
                    </span>
                  </div>

                  {/* Center Glowing Play Button */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '66px',
                      height: '66px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.88), rgba(0, 240, 255, 0.85))',
                      border: '2px solid rgba(255, 255, 255, 0.75)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 34px rgba(0, 240, 255, 0.65)',
                      transition: 'transform 0.25s ease'
                    }}
                  >
                    <Play size={28} fill="#ffffff" color="#ffffff" style={{ marginLeft: '3px' }} />
                  </div>
                </div>

                {/* Card Copy */}
                <div style={{ padding: '22px 24px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tactical)' }}>
                    <span>{clip.category}</span>
                    <span style={{ color: 'var(--blue-neon)' }}>{clip.views}</span>
                  </div>
                  <h3 style={{ fontSize: '1.18rem', marginBottom: '8px', lineHeight: 1.3 }}>
                    {clip.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {clip.subtitle}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Submit Your Clip Banner */}
        <Reveal delay={140}>
          <div
            className="hud-panel"
            style={{
              padding: '28px 30px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              background:
                'linear-gradient(125deg, rgba(0, 102, 255, 0.18) 0%, rgba(8, 14, 30, 0.92) 55%, rgba(168, 85, 247, 0.2) 100%)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', maxWidth: '660px' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'rgba(0, 240, 255, 0.14)',
                  border: '1px solid rgba(0, 240, 255, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Video size={26} color="#00f0ff" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.22rem', marginBottom: '4px' }}>
                  ¿TIENES UNA JUGADA ÉPICA O HEADSHOT IMPOSIBLE?
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Mira los clips diarios en nuestro TikTok oficial o comparte tu video en Discord para destacarlo en el portal de WolfTeam LATAM.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={serverConfig.socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '12px 22px', fontSize: '0.95rem' }}
              >
                <Film size={17} />
                <span>VER TIKTOK OFICIAL</span>
              </a>
              <a
                href={serverConfig.socialLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '12px 20px', fontSize: '0.95rem' }}
              >
                <span>ENVIAR CLIP</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Cinematic Highlight Preview Modal */}
      {activeClip && (
        <div
          onClick={() => setActiveClip(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(2, 4, 12, 0.88)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="hud-panel"
            style={{
              maxWidth: '820px',
              width: '100%',
              overflow: 'hidden',
              borderColor: 'rgba(0, 240, 255, 0.5)'
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={activeClip.image}
                alt={activeClip.title}
                style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', display: 'block' }}
              />
              <button
                type="button"
                onClick={() => setActiveClip(null)}
                aria-label="Cerrar clip"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  background: 'rgba(4, 8, 18, 0.82)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  color: '#fff',
                  borderRadius: '10px',
                  padding: '8px',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: '24px 28px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--blue-neon)', fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '0.84rem', letterSpacing: '0.14em', marginBottom: '8px' }}>
                <Sparkles size={14} />
                <span>{activeClip.tag} · {activeClip.duration}</span>
              </div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>{activeClip.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
                {activeClip.subtitle}
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href={activeClip.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '12px 24px', fontSize: '0.96rem' }}
                >
                  <ExternalLink size={17} />
                  <span>VER EN CANAL OFICIAL</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveClip(null)}
                  className="btn-secondary"
                  style={{ padding: '12px 22px', fontSize: '0.96rem' }}
                >
                  CERRAR
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BestMomentsSection;
