import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ProjectCard from '../../components/layout/ProjectCard';
import { StatCard, Badge, Tag, LevelTag, EmptyState } from '../../components/ui/Misc';
import Button from '../../components/ui/Button';
import styles from './SeniorDashboard.module.css';

export default function SeniorDashboard() {
  const { user, projects, toggleProjectPrivacy } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');

  const myProjects = projects.filter(p => p.authorId === user?.id || p.author === user?.name);
  const approved = myProjects.filter(p => p.status === 'approved');
  const pending  = myProjects.filter(p => p.status === 'pending');
  const rejected = myProjects.filter(p => p.status === 'rejected');

  const menuItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'projects', icon: '📁', label: 'My Projects', badge: myProjects.length },
    { id: 'privacy',  icon: '🔒', label: 'Privacy Settings' },
  ];

  return (
    <DashboardLayout user={user} menuItems={menuItems} activeTab={tab} onTabChange={setTab}>
      {tab === 'overview' && (
        <div className="page-enter">
          <h2 className={styles.pageTitle}>Welcome back, {user.name.split(' ')[0]} 👋</h2>
          <div className={styles.statsGrid}>
            <StatCard number={myProjects.length} label="Total Submitted"  icon="📁" color="var(--accent)" />
            <StatCard number={approved.length}   label="Approved"          icon="✅" color="var(--green)" />
            <StatCard number={pending.length}    label="Pending Review"    icon="⏳" color="var(--amber)" />
            <StatCard number={rejected.length}   label="Rejected"          icon="❌" color="var(--red)" />
          </div>

          {pending.length > 0 && (
            <div className={styles.alertBox}>
              ⏳ <strong>{pending.length} project{pending.length>1?'s':''}</strong> awaiting teacher review.
            </div>
          )}

          <div className={styles.sectionHead}>
            <h3>Recent Projects</h3>
            <Button variant="primary" size="sm" onClick={() => navigate('/submit')}>+ Submit New</Button>
          </div>
          {myProjects.length === 0 ? (
            <EmptyState icon="📁" title="No projects yet" desc="Submit your first project to get started!" />
          ) : (
            <div className={styles.cardGrid}>
              {myProjects.slice(0,4).map(p => (
                <ProjectCard key={p.id} project={p} showActions onTogglePrivacy={toggleProjectPrivacy} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'projects' && (
        <div className="page-enter">
          <div className={styles.sectionHead}>
            <h2 className={styles.pageTitle}>My Projects</h2>
            <Button variant="primary" size="sm" onClick={() => navigate('/submit')}>+ Submit New</Button>
          </div>
          {myProjects.length === 0 ? (
            <EmptyState icon="📁" title="No projects submitted yet" desc="Share your work with juniors!" />
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th>Project</th><th>Category</th><th>Level</th><th>Status</th><th>Visibility</th><th>Actions</th></tr></thead>
                <tbody>
                  {myProjects.map(p => (
                    <tr key={p.id}>
                      <td><strong>{p.title}</strong></td>
                      <td><Tag dept={p.dept} /></td>
                      <td><LevelTag level={p.level} /></td>
                      <td><Badge status={p.status} /></td>
                      <td><Badge status={p.private ? 'private' : 'public'} /></td>
                      <td>
                        <Button variant="ghost" size="sm" onClick={() => toggleProjectPrivacy(p.id)}>
                          {p.private ? '🔓 Make Public' : '🔒 Make Private'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'privacy' && (
        <div className="page-enter">
          <h2 className={styles.pageTitle}>Privacy Settings</h2>
          <p className={styles.subtitle}>Control who can view your projects and contact information.</p>
          <div className={styles.privacyList}>
            {myProjects.length === 0 ? (
              <EmptyState icon="🔒" title="No projects to configure" desc="Submit a project first." />
            ) : myProjects.map(p => (
              <div key={p.id} className={styles.privacyRow}>
                <div className={styles.privacyInfo}>
                  <div className={styles.privacyTitle}>{p.title}</div>
                  <div className={styles.privacyDesc}>
                    {p.private ? '🔒 Private — only you and your teacher can see this' : '🌐 Public — visible to all junior students'}
                  </div>
                </div>
                <button className={`${styles.toggle} ${p.private ? styles.toggleOn : ''}`} onClick={() => toggleProjectPrivacy(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
