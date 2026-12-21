import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Flame, Layers, Eye, X, Download } from 'lucide-react';
import { serverConfig } from '../config/serverConfig';
import { Reveal } from '../components/Reveal';

export const UpdatesShowcaseSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [inspectItem, setInspectItem] = useState(null);

  const categories = ['Todos', 'Rifles', 'Secundarias', 'Cuchillo', 'Mochilas'];
  const armory = serverConfig.customArmory || [];
  const filteredArmory =
    selectedCategory === 'Todos'
      ? armory
      : armory.filter((item) => item.category === selectedCategory);

  return (
    <section id="actualizaciones" className="section-wrapper">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              <span>NOVEDADES &amp; ARSENAL EXCLUSIVO</span>
            </div>
            <h2 className="section-title">
              ÚLTIMAS <span className="text-gradient-blue">ACTUALIZACIONES</span>
            </h2>
            <p className="section-description">
              Parches constantes, balance competitivo real y skins exclusivas diseñadas a medida para WolfTeam LATAM. Todo se actualiza automáticamente desde el Launcher NEO.
            </p>
          </div>
        </Reveal>

        {/* Major Patch Notes Cards with Bespoke AAA Artwork */}
        <div className="grid-3" style={{ marginBottom: '72px' }}>
          {serverConfig.updates.map((upd, idx) => (
            <Reveal key={upd.id} delay={idx * 100}>
              <article
                className="tactical-card"
                style={{
                  padding: 0,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: `${upd.tagColor}38`
                }}
              >
                {/* Media Banner */}
                <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                  <img
                    src={upd.image}
                    alt={upd.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.07)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(5, 10, 22, 0.96) 5%, rgba(5, 10, 22, 0.2) 55%, transparent 100%)'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '5px 12px',
                      borderRadius: '9999px',
                      background: 'rgba(4, 8, 18, 0.84)',
                      border: `1px solid ${upd.tagColor}88`,
                      color: upd.tagColor,
                      fontFamily: 'var(--font-tactical)',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em'
                    }}
                  >
                    <Flame size={13} />
                    <span>{upd.tag}</span>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '14px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: '#fff',
                      background: 'rgba(0, 102, 255, 0.4)',
                      border: '1px solid rgba(0, 240, 255, 0.4)',
                      padding: '3px 10px',
                      borderRadius: '6px'
                    }}
                  >
                    {upd.version}
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: '22px 24px 26px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tactical)', letterSpacing: '0.1em', marginBottom: '6px' }}>
                    {upd.date}
                  </span>
                  <h3 style={{ fontSize: '1.16rem', marginBottom: '10px', lineHeight: 1.3 }}>
                    {upd.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '16px' }}>
                    {upd.summary}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }}>
                    {upd.highlights.map((hl) => (
                      <li
                        key={hl}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                          fontSize: '0.84rem',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <CheckCircle2 size={15} color={upd.tagColor} style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Interactive Custom Skins Armory Showcase (REAL in-game PNGs) */}
        <Reveal>
          <div className="hud-panel" style={{ padding: '32px 26px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '18px',
                marginBottom: '28px'
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--blue-neon)', fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '0.86rem', letterSpacing: '0.14em', marginBottom: '6px' }}>
                  <Layers size={16} />
                  <span>ARSENAL PERSONALIZADO DEL SERVIDOR</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.95rem)' }}>
                  SKINS EXCLUSIVAS <span className="text-gradient-cyber">EN EL JUEGO</span>
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cyber-pill ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                    style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-4">
              {filteredArmory.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setInspectItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setInspectItem(item);
                  }}
                  style={{
                    cursor: 'pointer',
                    position: 'relative',
                    background: `radial-gradient(circle at 50% 30%, ${item.color}1e, rgba(6, 11, 24, 0.92) 72%)`,
                    border: `1px solid ${item.color}42`,
                    borderRadius: '14px',
                    padding: '18px',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = `0 16px 36px rgba(0,0,0,0.7), 0 0 26px ${item.color}38`;
                    e.currentTarget.style.borderColor = item.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = `${item.color}42`;
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-tactical)',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        color: item.color,
                        background: `${item.color}1a`,
                        border: `1px solid ${item.color}55`,
                        padding: '2px 9px',
                        borderRadius: '9999px'
                      }}
                    >
                      {item.rarity}
                    </span>
                    <Eye size={15} color="var(--text-muted)" />
                  </div>

                  <div
                    style={{
                      height: '124px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '14px',
                      padding: '6px'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      style={{
                        maxHeight: '112px',
                        maxWidth: '100%',
                        objectFit: 'contain',
                        filter: `drop-shadow(0 8px 18px ${item.color}44)`
                      }}
                    />
                  </div>

                  <div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-tactical)', letterSpacing: '0.08em' }}>
                      {item.category} · ID #{item.id}
                    </div>
                    <h4 style={{ fontSize: '1rem', marginTop: '2px', marginBottom: '6px', color: '#fff' }}>
                      {item.name}
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Inspect Skin Lightbox Modal */}
      {inspectItem && (
        <div
          onClick={() => setInspectItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            background: 'rgba(2, 4, 12, 0.86)',
            backdropFilter: 'blur(12px)',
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
              maxWidth: '560px',
              width: '100%',
              padding: '28px',
              borderColor: inspectItem.color,
              boxShadow: `0 25px 70px rgba(0,0,0,0.85), 0 0 40px ${inspectItem.color}44`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-tactical)',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  letterSpacing: '0.14em',
                  color: inspectItem.color,
                  background: `${inspectItem.color}20`,
                  border: `1px solid ${inspectItem.color}66`,
                  padding: '4px 12px',
                  borderRadius: '9999px'
                }}
              >
                <Sparkles size={13} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
                {inspectItem.rarity} · {inspectItem.category}
              </span>
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                aria-label="Cerrar vista previa"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#fff',
                  borderRadius: '8px',
                  padding: '6px',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                height: '210px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `radial-gradient(circle, ${inspectItem.color}28 0%, rgba(5,10,22,0.4) 70%)`,
                borderRadius: '12px',
                marginBottom: '20px',
                padding: '16px'
              }}
            >
              <img
                src={inspectItem.image}
                alt={inspectItem.name}
                style={{
                  maxHeight: '185px',
                  objectFit: 'contain',
                  filter: `drop-shadow(0 12px 28px ${inspectItem.color}66)`,
                  animation: 'subtle-float 4s ease-in-out infinite'
                }}
              />
            </div>

            <h3 style={{ fontSize: '1.45rem', marginBottom: '8px' }}>{inspectItem.name}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '22px', lineHeight: 1.6 }}>
              {inspectItem.desc}
            </p>

            <a
              href={serverConfig.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', padding: '13px 20px', fontSize: '0.98rem' }}
            >
              <Download size={18} />
              <span>DESCARGAR Y PROBAR EN EL JUEGO</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default UpdatesShowcaseSection;
