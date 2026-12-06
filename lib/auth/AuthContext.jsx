'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const TOKEN_KEY = 'admin_token';

function buildUser(email, token) {
	return {
		email,
		role: 'admin',
		getIdToken: async () => {
			if (typeof window !== 'undefined') {
				const stored = localStorage.getItem(TOKEN_KEY);
				if (stored) return stored;
			}
			return token || '';
		},
	};
}

export function AuthProvider({ children }) {
	const [currentUser, setCurrentUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let active = true;

		(async () => {
			try {
				const token = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
				const res = await fetch('/api/auth/me', {
					headers: token ? { Authorization: `Bearer ${token}` } : {},
					cache: 'no-store',
				});
				const data = await res.json().catch(() => null);

				if (active && res.ok && data?.success && data?.user?.email) {
					setCurrentUser(buildUser(data.user.email, token));
				} else if (typeof window !== 'undefined') {
					localStorage.removeItem(TOKEN_KEY);
				}
			} catch {
				// ignore bootstrapping errors
			} finally {
				if (active) setLoading(false);
			}
		})();

		return () => {
			active = false;
		};
	}, []);

	const login = useCallback(async (email, password) => {
		const res = await fetch('/api/auth/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email, password }),
		});
		const data = await res.json().catch(() => null);

		if (!res.ok || !data?.success) {
			throw new Error(data?.error || 'Login failed');
		}

		if (typeof window !== 'undefined' && data.token) {
			localStorage.setItem(TOKEN_KEY, data.token);
		}
		setCurrentUser(buildUser(data.user.email, data.token));
		return data.user;
	}, []);

	const logout = useCallback(async () => {
		try {
			await fetch('/api/auth/logout', { method: 'POST' });
		} catch {
			// ignore
		}
		if (typeof window !== 'undefined') {
			localStorage.removeItem(TOKEN_KEY);
			localStorage.removeItem('adminAuth');
		}
		setCurrentUser(null);
	}, []);

	return (
		<AuthContext.Provider value={{ currentUser, loading, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

// Custom hook — use this anywhere in the app
export function useAuth() {
	return useContext(AuthContext);
}
