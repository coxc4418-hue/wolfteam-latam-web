import React from 'react';
import { serverConfig } from '../config/serverConfig';
import { Server, Shield, Radio, Users, Crosshair } from 'lucide-react';

export const ServerStatusWidget = ({ liveData }) => {
  const srv = liveData?.server || {};
  const isOnline = srv.online !== false;
  const version = srv.version || serverConfig.serverStatus.clientVersion;
  const channels = srv.channels || [];

  return (
    <div className="hud-panel" style={{ maxWidth: '920px', margin: '0 auto', padding: '26px 30px' }}>
      {/* Top HUD Line */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '22px',
          paddingBottom: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Server size={20} color="var(--blue-neon)" />
          <span
            style={{
              fontFamily: 'var(--font-tactical)',
              fontSize: '1.08rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: 'var(--text-white)'
            }}
          >
            MONITOR TÁCTICO · SERVIDOR EN VIVO
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: isOnline ? 'rgba(16, 185, 129, 0.16)' : 'rgba(239, 68, 68, 0.16)',
            border: `1px solid ${isOnline ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`,
            padding: '6px 14px',
            borderRadius: '9999px',
            fontFamily: 'var(--font-tactical)',
            fontSize: '0.85rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            color: isOnline ? '#34d399' : '#f87171'
          }}
        >
          <Radio size={14} />
          <span>{isOnline ? 'EN LÍNEA 24/7' : 'MANTENIMIENTO'}</span>
        </div>
      </div>

      {/* Telemetry Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '16px',
          marginBottom: channels.length > 0 ? '20px' : 0
        }}
      >
        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Nodo Dedicado
          </span>
          <div style={{ fontFamily: 'var(--font-tactical)', fontWeight: 700, fontSize: '1rem', color: '#fff', marginTop: '3px' }}>
            {srv.region || serverConfig.serverStatus.regionNode}
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Parche Oficial
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.98rem', color: 'var(--blue-neon)', marginTop: '3px' }}>
            {version} · NEO
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Soldados Activos
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '1rem', color: '#fff', marginTop: '3px' }}>
            <Users size={15} color="#00f0ff" />
            <span>{Number(srv.total_users || 8).toLocaleString('es-VE')} registrados</span>
          </div>
        </div>

        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Bajas Registradas
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-tactical)', fontWeight: 800, fontSize: '1rem', color: '#c084fc', marginTop: '3px' }}>
            <Crosshair size={15} color="#a855f7" />
            <span>{Number(srv.total_kills || 14).toLocaleString('es-VE')} kills</span>
          </div>
        </div>
      </div>

      {/* Live Channels Chips */}
      {channels.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            paddingTop: '14px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          {channels.map((ch) => (
            <div
              key={ch.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(10, 20, 42, 0.78)',
                border: '1px solid rgba(0, 240, 255, 0.22)',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-tactical)',
                fontWeight: 700,
                color: '#e2e8f0'
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: ch.enabled && ch.is_open ? '#10b981' : '#f59e0b'
                }}
              />
              <span>{ch.name}</span>
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: '16px',
          paddingTop: '12px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}
      >
        <Shield size={14} color="var(--blue-neon)" />
        <span>{serverConfig.serverStatus.maintenanceNotice}</span>
      </div>
    </div>
  );
};

export default ServerStatusWidget;
