import React from 'react';
import { Shield, Users, Swords, Trophy, Crown, Sparkles, ArrowUpRight, Radio } from 'lucide-react';
import { serverConfig } from '../config/serverConfig';
import { Reveal } from '../components/Reveal';

export const ClansSection = ({ liveData }) => {
  const clans = liveData?.clans || [];
  const clanChannel = (liveData?.server?.channels || []).find((c) =>
    (c.name || '').toLowerCase().includes('clan')
  );

  const clanPerks = [
    {
      icon: Swords,
      color: '#00f0ff',
      title: 'Canal Exclusivo de Clanes',
      desc: 'Servidor dedicado (Puerto 8371) reservado únicamente para escuadrones y guerras oficiales.'
    },
    {
      icon: Trophy,
      color: '#f59e0b',
      title: 'Torneos & Skins Míticas',
      desc: 'Los clanes líderes de la temporada compiten por sets exclusivos Eclipse Imperial, Trueno y premios VIP.'
    },
    {
      icon: Users,
      color: '#a855f7',
      title: 'Emblema, Tag & Ranking Vivo',
      desc: 'Tu clan aparece automáticamente en esta tabla oficial con victorias, nivel, EXP y ratio en tiempo real.'
    }
  ];

  return (
    <section
      id="clanes"
      className="section-wrapper"
      style={{
        background: 'linear-gradient(180deg, rgba(5, 10, 22, 0.3) 0%, rgba(9, 16, 36, 0.72) 50%, rgba(5, 10, 22, 0.3) 100%)'
      }}
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              <span>GUERRA DE CLANES · TEMPORADA 1</span>
            </div>
            <h2 className="section-title">
              LISTA OFICIAL <span className="text-gradient-cyber">DE CLANES</span>
            </h2>
            <p className="section-description">
              Reúne a tu escuadra, conquista el Canal de Clanes y haz que el nombre de tu equipo domine la tabla latinoamericana.
            </p>
          </div>
        </Reveal>

        {/* Live Clan Channel Status Strip */}
        <Reveal delay={60}>
          <div
            className="hud-panel"
            style={{
              padding: '18px 24px',
              marginBottom: '34px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Radio size={20} color="#10b981" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '1.05rem', color: '#fff', letterSpacing: '0.08em' }}>
                  {clanChannel ? clanChannel.name : 'Canal de Clanes Oficial'} · ACTIVO 24/7
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {clans.length > 0
                    ? `${clans.length} clanes registrados actualmente compitiendo por el Top #1.`
                    : '¡Temporada inaugural abierta! El trono de Top #1 espera al primer clan oficial.'}
                </div>
              </div>
            </div>

            <a
              href={serverConfig.socialLinks.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: '0.92rem' }}
            >
              <span>RECLUTAR EN DISCORD</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        {clans.length > 0 ? (
          /* Real Live Clans Leaderboard */
          <Reveal delay={120}>
            <div className="hud-panel" style={{ padding: '22px', marginBottom: '36px' }}>
              <div className="cyber-table-wrap">
                <table className="cyber-table">
                  <thead>
                    <tr>
                      <th style={{ width: '70px' }}>#</th>
                      <th>Clan</th>
                      <th>Líder</th>
                      <th>Nivel</th>
                      <th>Miembros</th>
                      <th>V / D</th>
                      <th>Win Rate</th>
                      <th>EXP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clans.map((clan) => (
                      <tr key={clan.name}>
                        <td>
                          <span
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontWeight: 800,
                              color: clan.rank === 1 ? '#f59e0b' : clan.rank === 2 ? '#00f0ff' : '#a855f7'
                            }}
                          >
                            #{clan.rank}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Shield size={18} color="#00f0ff" />
                            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', fontSize: '1rem' }}>
                              {clan.name}
                            </span>
                          </div>
                        </td>
                        <td style={{ fontFamily: 'var(--font-tactical)', fontWeight: 700, color: 'var(--text-primary)' }}>
                          <Crown size={14} color="#f59e0b" style={{ marginRight: '6px', verticalAlign: '-2px' }} />
                          {clan.leader}
                        </td>
                        <td style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, color: 'var(--blue-neon)' }}>
                          NV. {clan.level}
                        </td>
                        <td style={{ color: 'var(--text-secondary)' }}>{clan.members}</td>
                        <td>
                          <span style={{ color: '#10b981', fontWeight: 700 }}>{clan.wins}W</span>
                          <span style={{ color: 'var(--text-muted)' }}> / </span>
                          <span style={{ color: '#f43f5e', fontWeight: 700 }}>{clan.losses}L</span>
                        </td>
                        <td>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.88rem', color: '#fff' }}>
                            {clan.win_rate}%
                          </span>
                        </td>
                        <td style={{ fontFamily: 'var(--font-tactical)', fontWeight: 800, color: '#c084fc' }}>
                          {Number(clan.exp || 0).toLocaleString('es-VE')} EXP
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        ) : (
          /* Season 1 Empty-State Recruitment Showcase */
          <Reveal delay={120}>
            <div
              className="hud-panel"
              style={{
                padding: '42px 30px',
                marginBottom: '36px',
                textAlign: 'center',
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(168, 85, 247, 0.2) 0%, rgba(7, 13, 28, 0.94) 68%)'
              }}
            >
              <div
                style={{
                  width: '68px',
                  height: '68px',
                  margin: '0 auto 18px auto',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.18), rgba(168, 85, 247, 0.24))',
                  border: '1px solid rgba(0, 240, 255, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 30px rgba(168, 85, 247, 0.35)'
                }}
              >
                <Sparkles size={32} color="#00f0ff" />
              </div>

              <h3 style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2rem)', marginBottom: '12px' }}>
                ¡FUNDA EL PRIMER CLAN OFICIAL DE <span className="text-energy">WOLFTEAM LATAM</span>!
              </h3>
              <p style={{ maxWidth: '660px', margin: '0 auto 26px auto', color: 'var(--text-secondary)', fontSize: '1.02rem' }}>
                La Temporada 1 acaba de iniciar y el podio de clanes está esperando a sus primeros campeones. Crea tu clan dentro del juego y aparecerá automáticamente aquí con estadísticas en vivo.
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <a
                  href={serverConfig.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '13px 28px', fontSize: '1rem' }}
                >
                  <Swords size={18} />
                  <span>ENTRAR Y CREAR CLAN</span>
                </a>
                <a
                  href={serverConfig.socialLinks.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ padding: '13px 26px', fontSize: '1rem' }}
                >
                  <span>BUSCAR EQUIPO EN DISCORD</span>
                </a>
              </div>
            </div>
          </Reveal>
        )}

        {/* Clan System Perks */}
        <div className="grid-3">
          {clanPerks.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <Reveal key={perk.title} delay={idx * 90}>
                <div className="tactical-card" style={{ height: '100%' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: `${perk.color}1a`,
                      border: `1px solid ${perk.color}55`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px'
                    }}
                  >
                    <Icon size={24} color={perk.color} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '10px' }}>{perk.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {perk.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClansSection;
