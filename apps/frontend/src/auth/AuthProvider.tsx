import React, { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
});

interface AuthContextType {
  keycloak: Keycloak.KeycloakInstance;
  authenticated: boolean;
  user: any;
  roles: string[];
  mfaRequired: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [mfaRequired, setMfaRequired] = useState(false);

  useEffect(() => {
    keycloak.init({ onLoad: 'check-sso', pkceMethod: 'S256' }).then(auth => {
      setAuthenticated(auth);
      if (auth) {
        setUser(keycloak.tokenParsed);
        setRoles(keycloak.tokenParsed?.roles || []);
        // MFA required action hint
        setMfaRequired(keycloak.hasRealmRole('mfa-required'));
      }
    });
  }, []);

  return (
    <AuthContext.Provider value={{ keycloak, authenticated, user, roles, mfaRequired }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
