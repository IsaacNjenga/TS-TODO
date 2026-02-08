import { createContext } from "react";

export interface NotifyOptions {
  description?: string;
  label?: string;
  onClick?: () => void;
  type?: "default" | "success" | "error" | "warning" | "info";
}

export interface NotificationContextType {
  notify: (title: string, options?: NotifyOptions) => void;
}

export const NotificationContext =
  createContext<NotificationContextType | undefined>(undefined);
