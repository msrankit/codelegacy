import { useState } from 'react';
import { Avatar } from '../ui/Misc';
import styles from './DashboardLayout.module.css';

export default function DashboardLayout({ user, menuItems, activeTab, onTabChange, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles.layout}>
      {/* Mobile overlay */}
      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Mobile top bar */}
      <div className={styles.mobileBar}>
        <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>☰</button>
        <span className={styles.mobileTitle}>{menuItems.find(m => m.id === activeTab)?.label || 'Dashboard'}</span>
      </div>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <button className={styles.closeBtn} onClick={() => setSidebarOpen(false)}>✕</button>
        <div className={styles.profile}>
          <Avatar emoji={user.avatar} size={56} bg={user.role === 'teacher' ? '#fce7f3' : user.role === 'senior' ? 'var(--accent-light)' : '#d1fae5'} />
          <h4>{user.name}</h4>
          <span className={styles.designation}>{user.designation || user.role === 'senior' ? `${user.role === 'senior' ? 'Senior' : user.role === 'junior' ? 'Junior' : ''} Student · Sem ${user.semester}` : user.designation}</span>
          <div className={styles.emailChip}>{user.email}</div>
        </div>

        <nav className={styles.menu}>
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`${styles.menuItem} ${activeTab === item.id ? styles.active : ''}`}
              onClick={() => { onTabChange(item.id); setSidebarOpen(false); }}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge > 0 && <span className={styles.menuBadge}>{item.badge}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
