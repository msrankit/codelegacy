import styles from './Misc.module.css';

export function Badge({ status }) {
  const map = {
    approved: { label: 'Approved', icon: '✅', cls: styles.approved },
    pending:  { label: 'Pending',  icon: '⏳', cls: styles.pending },
    rejected: { label: 'Rejected', icon: '❌', cls: styles.rejected },
    private:  { label: 'Private',  icon: '🔒', cls: styles.private },
    public:   { label: 'Public',   icon: '🌐', cls: styles.publicBadge },
  };
  const b = map[status] || map.pending;
  return <span className={`${styles.badge} ${b.cls}`}>{b.icon} {b.label}</span>;
}

export function Tag({ dept }) {
  const map = {
    CS:     { label: 'Computer Science', cls: styles.tagCS },
    AI:     { label: 'AI / ML',          cls: styles.tagAI },
    WEB:    { label: 'Web Dev',          cls: styles.tagWEB },
    Design: { label: 'Design',           cls: styles.tagDesign },
  };
  const t = map[dept] || { label: dept, cls: styles.tagCS };
  return <span className={`${styles.tag} ${t.cls}`}>{t.label}</span>;
}

export function LevelTag({ level }) {
  const cls = { Beginner: styles.lvlBeg, Intermediate: styles.lvlMid, Advanced: styles.lvlAdv };
  return <span className={`${styles.tag} ${cls[level] || styles.lvlBeg}`}>{level}</span>;
}

export function TechPill({ tech }) {
  return <span className={styles.techPill}>{tech}</span>;
}

export function StatCard({ number, label, icon, color }) {
  return (
    <div className={styles.statCard}>
      {icon && <div className={styles.statIcon} style={{ background: color + '22', color }}>{icon}</div>}
      <div className={styles.statNum} style={{ color: color || 'var(--accent)' }}>{number}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

export function Avatar({ emoji, size = 48, bg }) {
  return (
    <div className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.45, background: bg || 'var(--accent-light)' }}>
      {emoji}
    </div>
  );
}

export function EmptyState({ icon, title, desc }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export function Spinner() {
  return <div className={styles.spinner}></div>;
}
