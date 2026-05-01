import { createContext, useContext, useState, useEffect } from 'react';
import { PROJECTS, NOTIFICATIONS } from '../data/mockData';

const AppContext = createContext(null);
const STORAGE_USER = 'cl_user';
const STORAGE_TOKEN = 'cl_token';

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [projects, setProjects] = useState(PROJECTS);
  const [notifications, setNotifications] = useState([]);
  const [savedProjects, setSavedProjects] = useState([]);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const clearSession = () => {
    setUser(null);
    setNotifications([]);
    localStorage.removeItem(STORAGE_USER);
    localStorage.removeItem(STORAGE_TOKEN);
  };

  const getAuthHeaders = () => {
    const token = localStorage.getItem(STORAGE_TOKEN);
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const loadProjects = async () => {
    const headers = getAuthHeaders();
    if (!headers.Authorization) return;
    try {
      const res = await fetch('/api/projects', { headers });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.projects) setProjects(data.projects);
    } catch (error) {
      // fall back to local mock data when backend is unavailable
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('cl_theme');
    if (storedTheme) setTheme(storedTheme);

    const token = localStorage.getItem(STORAGE_TOKEN);
    if (!token) {
      const stored = localStorage.getItem(STORAGE_USER);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        setNotifications(NOTIFICATIONS[parsed.role] || []);
      }
      setLoadingAuth(false);
      return;
    }

    const initialize = async () => {
      try {
        const res = await fetch('/api/auth/me', { headers: getAuthHeaders() });
        if (!res.ok) throw new Error('Session expired');
        const data = await res.json();
        setUser(data.user);
        setNotifications(NOTIFICATIONS[data.user.role] || []);
        localStorage.setItem(STORAGE_USER, JSON.stringify(data.user));
        await loadProjects();
      } catch (error) {
        clearSession();
      } finally {
        setLoadingAuth(false);
      }
    };

    initialize();
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('cl_theme', next);
  };

  const login = (userData, token) => {
    setUser(userData);
    setNotifications(NOTIFICATIONS[userData.role] || []);
    localStorage.setItem(STORAGE_USER, JSON.stringify(userData));
    if (token) localStorage.setItem(STORAGE_TOKEN, token);
  };

  const logout = () => {
    clearSession();
  };

  const addProject = (project) => {
    const newProject = { ...project, id: projects.length + 1, status: 'pending', views: 0, saves: 0, featured: false };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const updateProjectStatus = (id, status, feedback = '') => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, status, feedback } : p));
  };

  const toggleProjectPrivacy = (id) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, private: !p.private } : p));
  };

  const toggleSave = (id) => {
    setSavedProjects(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      user, login, logout,
      theme, toggleTheme,
      projects, addProject, updateProjectStatus, toggleProjectPrivacy,
      savedProjects, toggleSave,
      notifications, markNotificationsRead, unreadCount,
      loadingAuth,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
