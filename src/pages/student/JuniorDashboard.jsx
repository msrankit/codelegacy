import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ProjectCard from '../../components/layout/ProjectCard';
import { StatCard, EmptyState } from '../../components/ui/Misc';
import { DEPT_LIST, TECH_LIST, LEVELS } from '../../data/mockData';
import styles from './JuniorDashboard.module.css';

export default function JuniorDashboard() {
  const { user, projects, savedProjects } = useApp();
  const [tab, setTab] = useState('browse');
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [tech, setTech] = useState('');
  const [level, setLevel] = useState('');

  const allPublic = projects.filter(p => p.status === 'approved' && !p.private);
  const filtered = allPublic.filter(p => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.techs.join(' ').toLowerCase().includes(search.toLowerCase())) return false;
    if (dept && p.dept !== dept) return false;
    if (tech && !p.techs.includes(tech)) return false;
    if (level && p.level !== level) return false;
    return true;
  });
  const saved = projects.filter(p => savedProjects.includes(p.id));

  const menuItems = [
    { id: 'browse', icon: '🔍', label: 'Browse Projects' },
    { id: 'saved',  icon: '🔖', label: 'Saved',  badge: saved.length },
    { id: 'stats',  icon: '📊', label: 'Overview' },
  ];

  return (
    <DashboardLayout user={user} menuItems={menuItems} activeTab={tab} onTabChange={setTab}>
      {tab === 'browse' && (
        <div className="page-enter">
          <h2 className={styles.pageTitle}>Browse Senior Projects</h2>
          <div className={styles.filters}>
            <input type="text" placeholder="🔍  Search…" value={search} onChange={e => setSearch(e.target.value)} className={styles.search} />
            <select value={dept} onChange={e => setDept(e.target.value)}>
              <option value="">All Depts</option>
              {DEPT_LIST.map(d => <option key={d} value={d}>{{ CS:'Computer Science', AI:'AI/ML', WEB:'Web Dev', Design:'Design' }[d]}</option>)}
            </select>
            <select value={tech} onChange={e => setTech(e.target.value)}>
              <option value="">All Tech</option>
              {TECH_LIST.map(t => <option key={t}>{t}</option>)}
            </select>
            <select value={level} onChange={e => setLevel(e.target.value)}>
              <option value="">All Levels</option>
              {LEVELS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <p className={styles.count}>{filtered.length} project{filtered.length !== 1 ? 's' : ''}</p>
          {filtered.length === 0 ? (
            <EmptyState icon="🔍" title="No results" desc="Try different filters." />
          ) : (
            <div className={styles.grid}>{filtered.map(p => <ProjectCard key={p.id} project={p} />)}</div>
          )}
        </div>
      )}

      {tab === 'saved' && (
        <div className="page-enter">
          <h2 className={styles.pageTitle}>Saved Projects</h2>
          {saved.length === 0 ? (
            <EmptyState icon="🔖" title="No saved projects" desc="Click 📌 on any project card to save it here." />
          ) : (
            <div className={styles.grid}>{saved.map(p => <ProjectCard key={p.id} project={p} />)}</div>
          )}
        </div>
      )}

      {tab === 'stats' && (
        <div className="page-enter">
          <h2 className={styles.pageTitle}>Overview</h2>
          <div className={styles.statsGrid}>
            <StatCard number={allPublic.length} label="Available Projects"  icon="📁" color="var(--accent)" />
            <StatCard number={saved.length}     label="Saved by You"        icon="🔖" color="var(--purple)" />
            <StatCard number={allPublic.filter(p => p.phone).length} label="Contactable Seniors" icon="📞" color="var(--green)" />
            <StatCard number={new Set(allPublic.flatMap(p => p.techs)).size} label="Technologies"  icon="⚙️" color="var(--amber)" />
          </div>
          <div className={styles.tip}>
            💡 <strong>Tip:</strong> Click the 📌 icon on any project card to save it for later reference. You can also contact senior students directly if they've shared their phone number!
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
