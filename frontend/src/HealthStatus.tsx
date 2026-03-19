import { useEffect, useState } from 'react';
import type { HealthStatus } from './types';

const API_BASE = 'http://localhost:3001';

export function HealthStatusIndicator() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchHealth() {
      try {
        const response = await fetch(`${API_BASE}/health`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: HealthStatus = await response.json();
        setHealth(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch');
        setHealth(null);
      } finally {
        setLoading(false);
      }
    }

    fetchHealth();
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="health-status health-status--loading">
        <span className="health-dot health-dot--loading"></span>
        <span>Checking backend...</span>
      </div>
    );
  }

  if (error || !health) {
    return (
      <div className="health-status health-status--error">
        <span className="health-dot health-dot--error"></span>
        <span>Backend offline</span>
      </div>
    );
  }

  const formatUptime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  return (
    <div className="health-status health-status--ok">
      <span className="health-dot health-dot--ok"></span>
      <span className="health-uptime">Backend uptime: {formatUptime(health.uptime_seconds)}</span>
      <span className="health-version">v{health.version}</span>
    </div>
  );
}
