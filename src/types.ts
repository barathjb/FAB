export interface AppNotification {
  id: string;
  title: string;
  body: string;
  appName: string;
  appColor: string;
  timestamp: string;
  iconType: "chat" | "alert" | "system" | "social";
}

export type NotificationStatus = "on" | "off";
