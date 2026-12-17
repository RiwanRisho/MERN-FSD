import { createContext, useContext, useEffect, useState } from 'react';
import * as authApi from '../api/authApi.js';
import { subscribeToUnauthorized } from '../api/axiosClient.js';
import { describeError } from '../utils/apiError.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState({ status: 'loading', user: null });
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const initialRequest = new AbortController();
    const unsubscribe = subscribeToUnauthorized(() => {
      setSession({ status: 'guest', user: null });
      setNotice({ message: 'Session expired. Please log in again.', errors: [] });
    });

    authApi.me({ initial: true, signal: initialRequest.signal }).then(user => {
      if (!initialRequest.signal.aborted) setSession({ status: 'authenticated', user });
    }).catch(error => {
      if (initialRequest.signal.aborted) return;
      setSession({ status: 'guest', user: null });
      if (error.response?.status !== 401) setNotice(describeError(error));
    });

    return () => {
      initialRequest.abort();
      unsubscribe();
    };
  }, []);

  async function login(fields) {
    const user = await authApi.login(fields);
    setNotice(null);
    setSession({ status: 'authenticated', user });
  }

  async function reloadProfile() {
    const user = await authApi.me();
    setSession({ status: 'authenticated', user });
  }

  async function logout() {
    try {
      await authApi.logout();
      setNotice(null);
    } catch (error) {
      setNotice(error.response?.status === 401 ? null : describeError(error));
    } finally {
      setSession({ status: 'guest', user: null });
    }
  }

  return (
    <AuthContext.Provider value={{
      ...session, notice, clearNotice: () => setNotice(null),
      register: authApi.register, login, logout, reloadProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
