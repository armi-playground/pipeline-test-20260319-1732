export interface HealthStatus {
  status: string;
  uptime_seconds: number;
  version: string;
}

export interface Item {
  id: number;
  name: string;
  description: string;
}
