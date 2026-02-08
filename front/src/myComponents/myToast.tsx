"use client";

import { Button } from "../components/ui/button";
import { toast } from "sonner";

export function MyToast({
  title,
  description,
  action,
  label,
  clickEvent,
}: any) {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast(`${title}`, {
          description: `${description}`,
          action: action && {
            label: `${label}`,
            onClick: () => {
              clickEvent();
            },
          },
        })
      }
    >
      Show Toast
    </Button>
  );
}
