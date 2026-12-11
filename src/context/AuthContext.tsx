import { createContext, ReactNode, useContext, useState } from "react";
import { saveUser } from "../data/auth";
import { signOutOfSupabase } from "../data/facebookAuth";
import type { User } from "../types/user";

type AuthValue = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void; // save changes to the logged-in user, e.g. profile picture
};

const AuthContext = createContext<AuthValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const login = (newUser: User) => setUser(newUser);
  const logout = () => {
    setUser(null);
    signOutOfSupabase(); // also end a Facebook login, if there was one
  };
  const updateUser = (updated: User) => {
    saveUser(updated); // keep it for the next login
    setUser(updated); // re-render every page that shows the user
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
};
