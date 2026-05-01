import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import ProjectCard from '../../components/layout/ProjectCard';
import { EmptyState } from '../../components/ui/Misc';
import { DEPT_LIST, TECH_LIST, LEVELS } from '../../data/mockData';
import styles from './Browse.module.css';

export default function Browse() {
  const { projects } = useApp();
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [tech, setTech] = useState('');
  const [level, setLevel] = useState('');
  const [sort, setSort] = useState('views');

  const visible = projects
    .filter(p => p.status === 'approved' && !p.private)
    .filter(p => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) &&
          !p.author.toLowerCase().includes(search.toLowerCase()) &&
          !p.techs.join(' ').toLowerCase().includes(search.toLowerCase())) return false;
      if (dept && p.dept !== dept) return false;
      if (tech && !p.techs.includes(tech)) return false;
      if (level && p.level !== level) return false;
      return true;
    })
    .sort((a, b) => sort === 'views' ? b.views - a.views : sort === 'saves' ? b.saves - a.saves : b.year.localeCompare(a.year));

  const clear = () => { setSearch(''); setDept(''); setTech(''); setLevel(''); };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.container}>
          <h1>Project Gallery</h1>
          <p>Explore and learn from fellow students' approved work</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.filters}>
          <input className={styles.searchInput} type="text" placeholder="🔍  Search title, tech, or student name…" value={search} onChange={e => setSearch(e.target.value)} />
          <select value={dept} onChange={e => setDept(e.target.value)}>
            <option value="">All Departments</option>
            {DEPT_LIST.map(d => <option key={d} value={d}>{{ CS: 'Computer Science', AI: 'AI / ML', WEB: 'Web Dev', Design: 'Design' }[d]}</option>)}
          </select>
          <select value={tech} onChange={e => setTech(e.target.value)}>
            <option value="">All Technologies</option>
            {TECH_LIST.map(t => <option key={t}>{t}</option>)}
          </select>
          <select value={level} onChange={e => setLevel(e.target.value)}>
            <option value="">All Levels</option>
            {LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="views">Sort: Most Viewed</option>
            <option value="saves">Sort: Most Saved</option>
            <option value="year">Sort: Newest</option>
          </select>
          {(search || dept || tech || level) && (
            <button className={styles.clearBtn} onClick={clear}>✕ Clear</button>
          )}
        </div>

        <div className={styles.resultMeta}>
          {visible.length} project{visible.length !== 1 ? 's' : ''} found
        </div>

        {visible.length === 0 ? (
          <EmptyState icon="🔍" title="No projects found" desc="Try adjusting your search or filters." />
        ) : (
          <div className={styles.grid}>
            {visible.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
