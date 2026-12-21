import React from 'react';
import { Radio, Skull, Flame, Shield, Zap } from 'lucide-react';

export const LiveKillTicker = ({ liveData }) => {
  const srv = liveData?.server || {};
  const recentKills = (liveData?.recent_kills || []).slice(0, 5);

  const items = [
    {
      icon: Radio,
      color: '#10b981',
      text: srv.online !== false ? 'SERVIDOR ONLINE 24/7 · LATINOAMÉRICA' : 'VERIFICANDO ESTADO DEL SERVIDOR'
    },
    {
      icon: Zap,
      color: '#00f0ff',
      text: `PARCHE ${srv.version || 'v1.6.51'} ACTIVO · CRYHP SUAVE 0.7 HP/S`
    },
    {
      icon: Shield,
      color: '#a855f7',
      text: `${Number(srv.total_users || 8).toLocaleString('es-VE')} SOLDADOS REGISTRADOS · 3 CANALES ACTIVOS`
    },
    {
      icon: Flame,
      color: '#f59e0b',
      text: 'COLECCIÓN ECLIPSE IMPERIAL & ALAS DE DEMONIO DISPONIBLES'
    },
    ...recentKills.map((k) => ({
      icon: Skull,
      color: '#f43f5e',
      text: `BAJA RECIENTE: ${k.killer} ELIMINÓ A ${k.victim}`
    }))
  ];

  // Duplicate list for seamless infinite marquee
  const loopItems = [...items, ...items];

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 5,
        width: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(90deg, rgba(4, 10, 24, 0.96), rgba(9, 18, 42, 0.94), rgba(4, 10, 24, 0.96))',
        borderTop: '1px solid rgba(0, 240, 255, 0.25)',
        borderBottom: '1px solid rgba(0, 240, 255, 0.25)',
        padding: '11px 0'
      }}
    >
      <div className="ticker-track">
        {loopItems.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={`${it.text}-${i}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 28px',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-tactical)',
                fontSize: '0.88rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#e2e8f0'
              }}
            >
              <Icon size={14} color={it.color} />
              <span>{it.text}</span>
              <span style={{ color: 'rgba(0, 240, 255, 0.35)', marginLeft: '14px' }}>///</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LiveKillTicker;
