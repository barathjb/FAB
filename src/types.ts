export interface NotificationItem {
  id: string;
  appName: string;
  packageName: string;
  title: string;
  content: string;
  timestamp: string;
  importance: 'high' | 'medium' | 'low';
  iconColor: string;
}

export interface AppItem {
  id: string;
  name: string;
  packageName: string;
  ramUsage: number; // in MB
  cpuUsage: number; // %
  category: 'social' | 'game' | 'utility' | 'system';
  iconColor: string;
  isKilled: boolean;
}

export interface FabConfig {
  blurAmount: number; // px
  opacity: number; // %
  size: 'sm' | 'md' | 'lg' | 'xl';
  showShadow: boolean;
  borderStrength: number; // %
  enableSound: boolean;
  clearNotificationsSpeed: number; // ms
  customTheme: 'translucent-light' | 'translucent-dark' | 'glass-cyan' | 'glass-amber';
}

export interface SystemLog {
  id: string;
  timestamp: string;
  type: 'info' | 'clear' | 'kill' | 'success';
  message: string;
}
