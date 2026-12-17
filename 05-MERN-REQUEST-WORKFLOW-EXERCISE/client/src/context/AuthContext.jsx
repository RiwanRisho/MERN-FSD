import { createContext, useContext, useEffect, useState } from 'react';
import * as auth from '../api/authApi.js';
import { handleUnauthorized } from '../api/axiosClient.js';
import { errorDetail } from '../components/Message.jsx';

const Context = createContext(null);

export function AuthProvider({ children }) {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState(null);

  function startSession(profile) {
    setUser(profile);
    setStatus('authenticated');
    setNotice(null);
  }

  function endSession(message) {
    setUser(null);
    setStatus('guest');
    setNotice(message);
  }

  useEffect(() => {
    const controller = new AbortController();
    const unsubscribe = handleUnauthorized(() => endSession({ message: 'Session expired. Please log in again.' }));
    auth.me({ signal: controller.signal, ignoreSession: true })
      .then(({ data }) => { if (!controller.signal.aborted) startSession(data.data); })
      .catch(error => {
        if (!controller.signal.aborted) endSession(error.response?.status === 401 ? null : errorDetail(error));
      });
    return () => { controller.abort(); unsubscribe(); };
  }, []);

  async function login(fields) {
    startSession((await auth.login(fields)).data.data);
  }

  async function logout() {
    let problem = null;
    try { await auth.logout(); }
    catch (error) { if (error.response?.status !== 401) problem = errorDetail(error); }
    finally { endSession(problem); }
  }

  async function reloadProfile() {
    setUser((await auth.me()).data.data);
  }

  return <Context.Provider value={{ user, status, notice, clearNotice: () => setNotice(null), login, logout, reloadProfile, register: auth.register }}>
    {children}
  </Context.Provider>;
}

export const useAuth = () => useContext(Context);
