import { createContext } from "react";

// export interface UserActions {
//   openSheet: boolean;
//   toggleSheet: () => void;
// }

// export interface UserContextType {
//   actions: UserActions;
// }

//alternative - better
export interface UserContextType {
  date: string;
  openSheet: boolean;
  toggleSheet: () => void;
  setDate: (date: string) => void;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined,
);
