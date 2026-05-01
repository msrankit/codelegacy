import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Avatar } from '../ui/Misc';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout, theme, toggleTheme, notifications, markNotificationsRead, unreadCount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleNotifClick = () => {
    setNotifOpen(!notifOpen);
    if (!notifOpen) markNotificationsRead();
  };

  const dashPath = user ? `/${user.role}-dashboard` : '/login';

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand} onClick={() => navigate('/')}>
        Code <span>Legacy</span>
      </div>

      {/* Desktop links */}
      <div className={styles.links}>
        <button className={`${styles.navBtn} ${isActive('/') ? styles.active : ''}`} onClick={() => navigate('/')}>Home</button>
        <button className={`${styles.navBtn} ${isActive('/browse') ? styles.active : ''}`} onClick={() => navigate('/browse')}>Browse</button>
        {user?.role === 'senior' && (
          <button className={`${styles.navBtn} ${isActive('/submit') ? styles.active : ''}`} onClick={() => navigate('/submit')}>Submit Project</button>
        )}
        {user && (
          <button className={`${styles.navBtn} ${isActive(dashPath) ? styles.active : ''}`} onClick={() => navigate(dashPath)}>Dashboard</button>
        )}
      </div>

      <div className={styles.right}>
        {/* Theme toggle */}
        <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/* Notifications */}
        {user && (
          <div className={styles.notifWrapper}>
            <button className={styles.iconBtn} onClick={handleNotifClick}>
              🔔
              {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
            </button>
            {notifOpen && (
              <div className={styles.notifPanel}>
                <div className={styles.notifHeader}>Notifications</div>
                {notifications.length === 0 ? (
                  <div className={styles.notifEmpty}>No notifications</div>
                ) : notifications.map(n => (
                  <div key={n.id} className={`${styles.notifItem} ${!n.read ? styles.unread : ''}`}>
                    <div className={styles.notifTitle}>{n.title}</div>
                    <div className={styles.notifBody}>{n.body}</div>
                    <div className={styles.notifTime}>{n.time}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Auth */}
        {user ? (
          <div className={styles.userMenu}>
            <button className={styles.userBtn} onClick={() => setMenuOpen(!menuOpen)}>
              <Avatar emoji={user.avatar} size={32} bg="var(--accent-light)" />
              <span className={styles.userName}>{user.name.split(' ')[0]}</span>
            </button>
            {menuOpen && (
              <div className={styles.dropdown}>
                <div className={styles.dropdownUser}>
                  <div className={styles.dropdownName}>{user.name}</div>
                  <div className={styles.dropdownEmail}>{user.email}</div>
                  <div className={styles.rolePill}>{user.role}</div>
                </div>
                <button className={styles.dropItem} onClick={() => { navigate(dashPath); setMenuOpen(false); }}>📊 Dashboard</button>
                <button className={styles.dropItem} onClick={() => { logout(); navigate('/'); setMenuOpen(false); }}>🚪 Logout</button>
              </div>
            )}
          </div>
        ) : (
          <button className={styles.loginBtn} onClick={() => navigate('/login')}>Login →</button>
        )}

        {/* Mobile menu toggle */}
        <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>

      {/* Mobile nav overlay */}
      {menuOpen && !user && (
        <div className={styles.mobileMenu}>
          <button onClick={() => { navigate('/'); setMenuOpen(false); }}>Home</button>
          <button onClick={() => { navigate('/browse'); setMenuOpen(false); }}>Browse</button>
          <button onClick={() => { navigate('/login'); setMenuOpen(false); }}>Login</button>
        </div>
      )}
    </nav>
  );
}
