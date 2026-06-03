import { NotificationItem, AppItem } from '../types';

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    appName: 'Slack',
    packageName: 'com.slack',
    title: '⚠️ Production Outage Reporting',
    content: 'Team lead: "@channel We have a sudden latency spike on Node-4. Check db connections!"',
    timestamp: 'Just now',
    importance: 'high',
    iconColor: '#4A154B',
  },
  {
    id: 'notif-2',
    appName: 'WhatsApp',
    packageName: 'com.whatsapp',
    title: 'Sarah Miller (5 messages)',
    content: '[Photos] "Look at what the dog did to the living room carpet absolute disaster... 🙈"',
    timestamp: '2m ago',
    importance: 'medium',
    iconColor: '#25D366',
  },
  {
    id: 'notif-3',
    appName: 'Spotify',
    packageName: 'com.spotify.music',
    title: 'Now Playing',
    content: 'Daft Punk - Harder, Better, Faster, Stronger (Radio Edit)',
    timestamp: 'Active',
    importance: 'low',
    iconColor: '#1DB954',
  },
  {
    id: 'notif-4',
    appName: 'Gmail',
    packageName: 'com.google.android.gm',
    title: 'Google Security Alert',
    content: 'New sign-in detected from Chrome on Linux (IP: 192.168.12.8)',
    timestamp: '15m ago',
    importance: 'high',
    iconColor: '#EA4335',
  },
  {
    id: 'notif-5',
    appName: 'Instagram',
    packageName: 'com.instagram.android',
    title: 'alex_foster started a live video',
    content: 'Watch live to see what they are discussing about the new Android 15 launch features!',
    timestamp: '25m ago',
    importance: 'low',
    iconColor: '#E1306C',
  }
];

export const INITIAL_APPS: AppItem[] = [
  {
    id: 'app-1',
    name: 'Genshin Impact',
    packageName: 'com.miHoYo.GenshinImpact',
    ramUsage: 1240,
    cpuUsage: 45,
    category: 'game',
    iconColor: '#3B82F6',
    isKilled: false,
  },
  {
    id: 'app-2',
    name: 'Google Chrome',
    packageName: 'com.android.chrome',
    ramUsage: 680,
    cpuUsage: 12,
    category: 'utility',
    iconColor: '#EA4335',
    isKilled: false,
  },
  {
    id: 'app-3',
    name: 'Instagram',
    packageName: 'com.instagram.android',
    ramUsage: 410,
    cpuUsage: 8,
    category: 'social',
    iconColor: '#E1306C',
    isKilled: false,
  },
  {
    id: 'app-4',
    name: 'Duolingo',
    packageName: 'com.duolingo',
    ramUsage: 180,
    cpuUsage: 1,
    category: 'utility',
    iconColor: '#58CC02',
    isKilled: false,
  },
  {
    id: 'app-5',
    name: 'Discord',
    packageName: 'com.discord',
    ramUsage: 340,
    cpuUsage: 5,
    category: 'social',
    iconColor: '#5865F2',
    isKilled: false,
  },
  {
    id: 'app-6',
    name: 'Apex Legends Mobile',
    packageName: 'com.ea.gp.apexlegendsmobilefps',
    ramUsage: 1820,
    cpuUsage: 62,
    category: 'game',
    iconColor: '#DC2626',
    isKilled: false,
  }
];

// Seed arrays for procedural generators
export const RAND_NOTIFS = [
  { appName: 'Twitter', packageName: 'com.twitter.android', title: 'Trending Topic', content: 'Android 15 Developer Preview releases visual cleanup guidelines!', importance: 'low', iconColor: '#1DA1F2' },
  { appName: 'Uber', packageName: 'com.ubercab', title: 'Your Ride Arrived', content: 'Driver John is outside in a Silver Camry. License No: GMD-9876', importance: 'high', iconColor: '#000000' },
  { appName: 'Netflix', packageName: 'com.netflix.mediaclient', title: 'New Arrival', content: 'Season 2 of your favorite sci-fi thriller is streaming now! 🍿', importance: 'low', iconColor: '#E50914' },
  { appName: 'Duolingo', packageName: 'com.duolingo', title: '🔥 Flame At Risk!', content: 'Do your 5-minute Spanish session now or Duo will be very sad.', importance: 'high', iconColor: '#58CC02' },
  { appName: 'LinkedIn', packageName: 'com.linkedin.android', title: 'Profile Views Up', content: '3 recruiters viewed your "Senior React Native Engineer" profile today!', importance: 'medium', iconColor: '#0077B5' },
  { appName: 'Teams', packageName: 'com.microsoft.teams', title: 'Standup Meeting', content: 'Scheduled starts in 5 minutes with "Enterprise Platform Ops Plan"', importance: 'high', iconColor: '#464EB8' },
];

export const RAND_APPS = [
  { name: 'Spotify Music', packageName: 'com.spotify.music', ramUsage: 220, cpuUsage: 4, category: 'utility', iconColor: '#1DB954' },
  { name: 'PUBG Mobile', packageName: 'com.tencent.ig', ramUsage: 1450, cpuUsage: 58, category: 'game', iconColor: '#F59E0B' },
  { name: 'TikTok', packageName: 'com.zhiliaoapp.musically', ramUsage: 520, cpuUsage: 18, category: 'social', iconColor: '#000000' },
  { name: 'Slack', packageName: 'com.slack', ramUsage: 490, cpuUsage: 3, category: 'social', iconColor: '#4A154B' },
  { name: 'Google Maps', packageName: 'com.google.android.apps.maps', ramUsage: 310, cpuUsage: 10, category: 'utility', iconColor: '#34A853' },
  { name: 'Binance', packageName: 'com.binance.dev', ramUsage: 390, cpuUsage: 15, category: 'utility', iconColor: '#F0B90B' },
];
