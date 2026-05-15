"use client";
import React, { createContext, useContext, useState } from "react";
interface User { uid: string; displayName: string; email: string; }
interface AuthContextType { user: User | null; loading: boolean; signIn: () => Promise<void>; signOut: () => Promise<void>; }
const AuthContext = createContext<AuthContextType>({ user: null, loading: false, signIn: async () => {}, signOut: async () => {} });
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const signIn = async () => setUser({ uid: "1", displayName: "Marco Rossi", email: "marco@example.com" });
  const signOut = async () => setUser(null);
  return <AuthContext.Provider value={{ user, loading: false, signIn, signOut }}>{children}</AuthContext.Provider>;
}
