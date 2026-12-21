import { useState, useEffect, useCallback } from 'react';
import { serverConfig } from '../config/serverConfig';

const DEFAULT_FALLBACK = {
  ok: true,
  updated_at: null,
  server: {
    online: true,
    version: 'v1.6.51',
    region: serverConfig.serverStatus.regionNode,
    total_users: 8,
    active_24h: 4,
    total_clans: 0,
    total_kills: 14,
    channels: [
      { id: 1, name: 'New Players Channel', port: 40707, is_open: 1, enabled: 1 },
      { id: 2, name: 'Global Channel 1', port: 40707, is_open: 1, enabled: 1 },
      { id: 3, name: 'Clanes (solo con clan)', port: 8371, is_open: 1, enabled: 1 }
    ]
  },
  ranking_kills: [],
  ranking_gp: [],
  clans: [],
  recent_kills: []
};

export function useLiveServerData() {
  const [data, setData] = useState(DEFAULT_FALLBACK);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [source, setSource] = useState('snapshot');

  const fetchStats = useCallback(async (manual = false) => {
    if (manual) setIsRefreshing(true);
    const cacheBust = `?t=${Date.now()}`;

    const tryFetch = async (url) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!json || !json.server) throw new Error('Invalid payload');
        return json;
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      // 1) Try live HTTPS synced endpoint first
      const live = await tryFetch(serverConfig.liveStats.remoteUrl + cacheBust);
      setData(live);
      setSource('live');
    } catch {
      try {
        // 2) Instant local bundled snapshot fallback
        const local = await tryFetch(serverConfig.liveStats.fallbackUrl + cacheBust);
        setData(local);
        setSource('snapshot');
      } catch {
        // Keep current/default state gracefully
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStats(false);
    const interval = setInterval(() => fetchStats(false), serverConfig.liveStats.refreshIntervalMs);
    return () => clearInterval(interval);
  }, [fetchStats]);

  return {
    data,
    loading,
    isRefreshing,
    source,
    refresh: () => fetchStats(true)
  };
}

export default useLiveServerData;
