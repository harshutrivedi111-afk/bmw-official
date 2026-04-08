import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  principalId: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): AuthState {
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isAuthenticated = loginStatus === "success" && !!identity;
  const isLoading = loginStatus === "logging-in";
  const principalId = identity ? identity.getPrincipal().toString() : null;

  return {
    isAuthenticated,
    isLoading,
    principalId,
    login,
    logout: clear,
  };
}
