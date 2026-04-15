import React from 'react';

export interface IAuthContext {
  signIn: (credentials: any) => Promise<void>;
  signUp: (userInfo: any) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = React.createContext<IAuthContext | undefined>(undefined);
