type Listener = (authed: boolean) => void;

const TOKEN_KEY = 'token';
const listeners = new Set<Listener>();

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export function login(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  listeners.forEach(l => l(true));
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  listeners.forEach(l => l(false));
}

export function onAuthChange(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}


