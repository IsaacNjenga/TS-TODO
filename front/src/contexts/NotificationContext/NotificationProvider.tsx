import { type ReactNode } from "react";
import { toast } from "sonner";
import { NotificationContext, type NotifyOptions } from "./NotificationContext";

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const notify = (title: string, options: NotifyOptions = {}) => {
    const { description, label, onClick, type = "default" } = options;

    const toastFn = type === "default" ? toast : toast[type];

    toastFn(title, {
      description,
      action:
        label && onClick
          ? {
              label,
              onClick,
            }
          : undefined,
    });
  };

  const value = { notify };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
