import { useState, type ReactNode } from "react";
import { UserContext } from "./UserContext";

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [openSheet, setOpenSheet] = useState<boolean>(false);
  const [date, setDate] = useState<string>(new Date().toString());

  const toggleSheet = () => setOpenSheet((prev) => !prev);

  const value = { date, setDate, openSheet, toggleSheet };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
