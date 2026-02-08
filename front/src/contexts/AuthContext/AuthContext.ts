import { createContext } from "react";

export interface User {
  _id: string;
  name: string;
  email: string;
  token: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
  //__v: number;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (payload: { userData: User; userToken: string }) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
