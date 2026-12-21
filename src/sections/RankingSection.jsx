import React, { useMemo, useState } from 'react';
import { Trophy, Crosshair, Skull, Flame, Search, RefreshCw, Shield, Crown, Zap, Radio } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const getRankTitle = (level, badge) => {
  if (badge && badge.toUpperCase().includes('ADM')) return 'ADMINISTRADOR';
  if (badge && badge.toUpperCase().includes('GM')) return 'GAME MASTER';
  if (level >= 62) return 'COMANDANTE SUPREMO';
  if (level >= 55) return 'GENERAL DE BRIGADA';
  if (level >= 48) return 'CORONEL ELITE';
  if (level >= 35) return 'MAYOR TÁCTICO';
  if (level >= 20) return 'CAPITÁN';
  return 'SOLDADO ACTIVO';
};

const formatNumber = (n) => Number(n || 0).toLocaleString('es-VE');

const formatSyncTime = (iso) => {
  if (!iso) return 'Sincronizado';
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'En vivo';
  }
};

export const RankingSection = ({ liveData, isRefreshing, onRefresh }) => {
  const [activeTab, setActiveTab] = useState('kills'); // 'kills' | 'gp' | 'feed'
  const [search, setSearch] = useState('');

  const killsList = liveData?.ranking_kills || [];
  const gpList = liveData?.ranking_gp || [];
  const killFeed = liveData?.recent_kills || [];

  const activeList = activeTab === 'gp' ? gpList : killsList;

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return activeList;
    return activeList.filter(
      (p) =>
        (p.callsign || '').toLowerCase().includes(q) ||
        (p.clan || '').toLowerCase().includes(q)
    );
  }, [activeList, search]);

  const podium = activeList.slice(0, 3);
  const podiumMeta = [
    {
      place: 1,
      accent: '#f59e0b',
      bg: 'linear-gradient(155deg, rgba(245, 158, 11, 0.2), rgba(10, 16, 32, 0.92))',
      border: 'rgba(245, 158, 11, 0.55)',
      label: 'TOP #1 · LÍDER'
    },
    {
      place: 2,
      accent: '#00f0ff',
      bg: 'linear-gradient(155deg, rgba(0, 240, 255, 0.16), rgba(10, 16, 32, 0.92))',
      border: 'rgba(0, 240, 255, 0.45)',
      label: 'TOP #2 · ÉLITE'
    },
    {
      place: 3,
      accent: '#a855f7',
      bg: 'linear-gradient(155deg, rgba(168, 85, 247, 0.16), rgba(10, 16, 32, 0.92))',
      border: 'rgba(168, 85, 247, 0.45)',
      label: 'TOP #3 · VETERANO'
    }
  ];

  return (
    <section id="ranking" className="section-wrapper">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              <span>TEMPORADA 1 · CLASIFICACIÓN EN VIVO</span>
            </div>
            <h2 className="section-title">
              RANKING OFICIAL <span className="text-gradient-blue">DE COMBATE</span>
            </h2>
            <p className="section-description">
              Estadísticas sincronizadas directamente desde el servidor de WolfTeam LATAM. Sube de rango acumulando bajas, victorias y GP en cada partida.
            </p>
          </div>
        </Reveal>

        {/* Controls Bar */}
        <Reveal delay={60}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '34px'
            }}
          >
            {/* Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                type="button"
                className={`cyber-pill ${activeTab === 'kills' ? 'active' : ''}`}
                onClick={() => setActiveTab('kills')}
              >
                <Crosshair size={16} />
                <span>Top Kills</span>
              </button>
              <button
                type="button"
                className={`cyber-pill ${activeTab === 'gp' ? 'active' : ''}`}
                onClick={() => setActiveTab('gp')}
              >
                <Zap size={16} />
                <span>Top GP &amp; Nivel</span>
              </button>
              <button
                type="button"
                className={`cyber-pill ${activeTab === 'feed' ? 'active' : ''}`}
                onClick={() => setActiveTab('feed')}
              >
                <Skull size={16} />
                <span>Feed de Bajas ({killFeed.length})</span>
              </button>
            </div>

            {/* Search + Refresh */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {activeTab !== 'feed' && (
                <div style={{ position: 'relative' }}>
                  <Search
                    size={16}
                    color="var(--text-muted)"
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar soldado..."
                    aria-label="Buscar jugador en el ranking"
                    style={{
                      background: 'rgba(9, 15, 30, 0.85)',
                      border: '1px solid rgba(0, 240, 255, 0.25)',
                      borderRadius: '9999px',
                      padding: '9px 16px 9px 36px',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      width: '210px'
                    }}
                  />
                </div>
              )}

              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                className="cyber-pill"
                title="Actualizar estadísticas del servidor"
                style={{ padding: '9px 15px' }}
              >
                <RefreshCw
                  size={15}
                  style={{ animation: isRefreshing ? 'radar-spin 1s linear infinite' : 'none' }}
                />
                <span>{formatSyncTime(liveData?.updated_at)}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {activeTab !== 'feed' ? (
          <>
            {/* Top 3 Holographic Podium */}
            {podium.length > 0 && !search.trim() && (
              <div className="grid-3" style={{ marginBottom: '34px' }}>
                {podium.map((player, idx) => {
                  const meta = podiumMeta[idx] || podiumMeta[2];
                  return (
                    <Reveal key={player.callsign} delay={idx * 90} direction="scale">
                      <div
                        className="tactical-card"
                        style={{
                          background: meta.bg,
                          borderColor: meta.border,
                          padding: '26px',
                          height: '100%'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '16px'
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'var(--font-tactical)',
                              fontSize: '0.82rem',
                              fontWeight: 800,
                              letterSpacing: '0.14em',
                              color: meta.accent,
                              background: `${meta.accent}1a`,
                              border: `1px solid ${meta.accent}55`,
                              padding: '4px 12px',
                              borderRadius: '9999px'
                            }}
                          >
                            {meta.label}
                          </span>
                          <Crown size={24} color={meta.accent} style={{ filter: `drop-shadow(0 0 10px ${meta.accent})` }} />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                          <h3 style={{ fontSize: '1.35rem', color: '#fff', letterSpacing: '0.04em' }}>
                            {player.callsign}
                          </h3>
                          {player.is_staff && (
                            <span
                              style={{
                                fontSize: '0.7rem',
                                fontFamily: 'var(--font-tactical)',
                                fontWeight: 800,
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: 'rgba(244, 63, 94, 0.2)',
                                border: '1px solid rgba(244, 63, 94, 0.5)',
                                color: '#fb7185'
                              }}
                            >
                              {player.badge || 'STAFF'}
                            </span>
                          )}
                        </div>

                        <p
                          style={{
                            fontFamily: 'var(--font-tactical)',
                            fontSize: '0.84rem',
                            color: 'var(--text-secondary)',
                            letterSpacing: '0.1em',
                            marginBottom: '18px'
                          }}
                        >
                          NV. {player.level} · {getRankTitle(player.level, player.badge)}
                        </p>

                        {/* Key Metrics */}
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '10px',
                            paddingTop: '14px',
                            borderTop: '1px solid rgba(255, 255, 255, 0.08)'
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Kills</div>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: meta.accent }}>
                              {formatNumber(player.kills)}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>K/D</div>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                              {Number(player.kd || 0).toFixed(2)}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>GP</div>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 800, color: 'var(--blue-neon)' }}>
                              {formatNumber(player.gp)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}

            {/* Full Leaderboard Table */}
            <Reveal delay={140}>
              <div className="hud-panel" style={{ padding: '22px' }}>
                <div className="cyber-table-wrap">
                  <table className="cyber-table">
                    <thead>
                      <tr>
                        <th style={{ width: '72px' }}>#</th>
                        <th>Soldado</th>
                        <th>Rango / Nivel</th>
                        <th>Kills</th>
                        <th>Muertes</th>
                        <th>K/D Ratio</th>
                        <th>GP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredList.length === 0 ? (
                        <tr>
                          <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                            No se encontraron jugadores con ese nombre.
                          </td>
                        </tr>
                      ) : (
                        filteredList.map((player) => {
                          const kdVal = Number(player.kd || 0);
                          const kdPct = Math.min(100, Math.round((kdVal / 5) * 100));
                          const rankColor =
                            player.rank === 1
                              ? '#f59e0b'
                              : player.rank === 2
                                ? '#00f0ff'
                                : player.rank === 3
                                  ? '#a855f7'
                                  : 'var(--text-secondary)';
                          return (
                            <tr key={`${activeTab}-${player.callsign}`}>
                              <td>
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '34px',
                                    height: '34px',
                                    borderRadius: '8px',
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 800,
                                    fontSize: '0.92rem',
                                    color: rankColor,
                                    background: player.rank <= 3 ? `${rankColor}1c` : 'rgba(255,255,255,0.04)',
                                    border: `1px solid ${player.rank <= 3 ? `${rankColor}55` : 'rgba(255,255,255,0.07)'}`
                                  }}
                                >
                                  {player.rank}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                  <span style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '1.08rem', color: '#fff', letterSpacing: '0.04em' }}>
                                    {player.callsign}
                                  </span>
                                  {player.is_staff && (
                                    <span
                                      style={{
                                        fontSize: '0.68rem',
                                        fontFamily: 'var(--font-tactical)',
                                        fontWeight: 800,
                                        padding: '2px 7px',
                                        borderRadius: '4px',
                                        background: 'rgba(244, 63, 94, 0.18)',
                                        border: '1px solid rgba(244, 63, 94, 0.45)',
                                        color: '#fda4af'
                                      }}
                                    >
                                      {player.badge || 'GM'}
                                    </span>
                                  )}
                                  {player.clan && (
                                    <span style={{ fontSize: '0.78rem', color: 'var(--blue-neon)' }}>
                                      [{player.clan}]
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <Shield size={14} color="var(--blue-neon)" />
                                  <span style={{ fontFamily: 'var(--font-tactical)', fontWeight: 700, color: 'var(--text-primary)' }}>
                                    NV. {player.level}
                                  </span>
                                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    · {getRankTitle(player.level, player.badge)}
                                  </span>
                                </div>
                              </td>
                              <td>
                                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#00f0ff', fontSize: '1rem' }}>
                                  {formatNumber(player.kills)}
                                </span>
                              </td>
                              <td style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-tactical)', fontWeight: 700 }}>
                                {formatNumber(player.deaths)}
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.88rem', fontWeight: 700, color: '#fff', minWidth: '44px' }}>
                                    {kdVal.toFixed(2)}
                                  </span>
                                  <div
                                    style={{
                                      flex: 1,
                                      maxWidth: '90px',
                                      height: '6px',
                                      background: 'rgba(255,255,255,0.08)',
                                      borderRadius: '9999px',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    <div
                                      style={{
                                        width: `${Math.max(kdVal > 0 ? 14 : 0, kdPct)}%`,
                                        height: '100%',
                                        background: 'linear-gradient(90deg, #0066ff, #00f0ff)'
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, color: '#fbbf24', fontSize: '0.98rem' }}>
                                  {formatNumber(player.gp)} GP
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Live Sync Footer */}
                <div
                  style={{
                    marginTop: '14px',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Radio size={14} color="#10b981" />
                    <span>
                      Telemetría oficial del servidor · {formatNumber(liveData?.server?.total_users)} soldados registrados · {formatNumber(liveData?.server?.total_kills)} bajas acumuladas
                    </span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-tactical)', color: 'var(--blue-neon)', letterSpacing: '0.08em' }}>
                    {liveData?.server?.version || 'v1.6.51'} · WOLFTEAM LATAM
                  </span>
                </div>
              </div>
            </Reveal>
          </>
        ) : (
          /* Real-Time Kill Feed Tab */
          <Reveal>
            <div className="hud-panel" style={{ padding: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <Flame size={20} color="#f43f5e" />
                <h3 style={{ fontSize: '1.15rem', letterSpacing: '0.08em' }}>
                  REGISTRO RECIENTE DE BAJAS EN EL SERVIDOR
                </h3>
              </div>

              {killFeed.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '28px 0' }}>
                  Aún no hay bajas registradas en esta sesión. ¡Entra a una sala y marca la primera sangre!
                </p>
              ) : (
                <div className="grid-2" style={{ gap: '14px' }}>
                  {killFeed.map((ev) => (
                    <div
                      key={ev.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '14px 18px',
                        borderRadius: '10px',
                        background: 'rgba(10, 18, 36, 0.78)',
                        border: '1px solid rgba(244, 63, 94, 0.24)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, color: '#00f0ff', fontSize: '1rem' }}>
                          {ev.killer}
                        </span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            background: 'rgba(244, 63, 94, 0.18)',
                            color: '#fb7185',
                            fontFamily: 'var(--font-tactical)',
                            fontSize: '0.78rem',
                            fontWeight: 800
                          }}
                        >
                          <Skull size={13} /> ELIMINÓ A
                        </span>
                        <span style={{ fontFamily: 'var(--font-tactical)', fontWeight: 700, color: '#e2e8f0', fontSize: '0.98rem' }}>
                          {ev.victim}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {ev.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default RankingSection;
