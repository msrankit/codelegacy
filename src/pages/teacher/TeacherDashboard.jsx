import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ProjectCard from '../../components/layout/ProjectCard';
import ProjectModal from '../../components/layout/ProjectModal';
import { StatCard, Badge, Tag, LevelTag, EmptyState } from '../../components/ui/Misc';
import Button from '../../components/ui/Button';
import styles from './TeacherDashboard.module.css';

export default function TeacherDashboard() {
  const { user, projects, updateProjectStatus } = useApp();
  const [tab, setTab] = useState('overview');
  const [previewProject, setPreviewProject] = useState(null);
  const [rejectModal, setRejectModal] = useState(null); // project id
  const [feedback, setFeedback] = useState('');

  const pending  = projects.filter(p => p.status === 'pending');
  const approved = projects.filter(p => p.status === 'approved');
  const rejected = projects.filter(p => p.status === 'rejected');

  const menuItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'classes',  icon: '📚', label: 'Classes' },
    { id: 'review',   icon: '⚠️', label: 'Pending Review', badge: pending.length },
    { id: 'approved', icon: '✅', label: 'Approved' },
    { id: 'rejected', icon: '❌', label: 'Rejected' },
  ];

  const approve = (id) => { updateProjectStatus(id, 'approved'); };
  const openReject = (id) => { setRejectModal(id); setFeedback(''); };
  const confirmReject = () => {
    if (!feedback.trim()) { alert('Please provide feedback.'); return; }
    updateProjectStatus(rejectModal, 'rejected', feedback.trim());
    setRejectModal(null);
  };

  const classes = [
    { name: 'B.Tech CSE — 6th Sem', batch: '2022-26', section: 'Section A', pendingCount: pending.length },
    { name: 'B.Tech ECE — 4th Sem', batch: '2023-27', section: 'Section B', pendingCount: 0 },
    { name: 'BCA — 2nd Sem',        batch: '2025-28', section: 'Section C', pendingCount: 3 },
  ];

  return (
    <>
      <DashboardLayout user={user} menuItems={menuItems} activeTab={tab} onTabChange={setTab}>
        {tab === 'overview' && (
          <div className="page-enter">
            <h2 className={styles.pageTitle}>Good day, {user.name.split(' ')[0]} 👋</h2>
            <p className={styles.subtitle}>{user.designation} · Department of {user.dept}</p>
            <div className={styles.statsGrid}>
              <StatCard number={pending.length}  label="Pending Review"    icon="⏳" color="var(--amber)" />
              <StatCard number={approved.length} label="Approved Projects" icon="✅" color="var(--green)" />
              <StatCard number={rejected.length} label="Rejected"          icon="❌" color="var(--red)" />
              <StatCard number={projects.length} label="Total Submitted"   icon="📁" color="var(--accent)" />
            </div>
            {pending.length > 0 && (
              <div className={styles.alertBox}>
                ⚠️ <strong>{pending.length} project{pending.length>1?'s':''}</strong> waiting for your review. <button className={styles.alertLink} onClick={() => setTab('review')}>Review now →</button>
              </div>
            )}
            <h3 className={styles.sectionTitle}>Recent Submissions</h3>
            <div className={styles.summaryTable}>
              {projects.slice(0,5).map(p => (
                <div key={p.id} className={styles.summaryRow}>
                  <div><div className={styles.projName}>{p.title}</div><div className={styles.projAuthor}>{p.author} · {p.year}</div></div>
                  <Badge status={p.status} />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'classes' && (
          <div className="page-enter">
            <h2 className={styles.pageTitle}>My Assigned Classes</h2>
            <div className={styles.classGrid}>
              {classes.map((cls, i) => (
                <div key={i} className={styles.classCard}>
                  <h3>{cls.name}</h3>
                  <p>Batch {cls.batch} · {cls.section}</p>
                  <Badge status={cls.pendingCount > 0 ? 'pending' : 'approved'} />
                  <div className={styles.pendingLabel}>{cls.pendingCount} pending project{cls.pendingCount !== 1 ? 's' : ''}</div>
                  <Button variant="primary" size="sm" onClick={() => setTab('review')} fullWidth>View Projects</Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'review' && (
          <div className="page-enter">
            <h2 className={styles.pageTitle}>Project Verification Portal</h2>
            <p className={styles.subtitle}>Review student submissions and provide constructive feedback.</p>
            {pending.length === 0 ? (
              <EmptyState icon="🎉" title="All caught up!" desc="No pending projects to review." />
            ) : (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Project Name</th><th>Student</th><th>Year</th><th>Category</th><th>Level</th><th>Actions</th></tr></thead>
                  <tbody>
                    {pending.map(p => (
                      <tr key={p.id}>
                        <td><strong>{p.title}</strong></td>
                        <td>{p.author}</td>
                        <td>{p.year}</td>
                        <td><Tag dept={p.dept} /></td>
                        <td><LevelTag level={p.level} /></td>
                        <td>
                          <div className={styles.actionBtns}>
                            <Button variant="ghost" size="sm" onClick={() => setPreviewProject(p)}>Preview</Button>
                            <Button variant="success" size="sm" onClick={() => approve(p.id)}>✅ Approve</Button>
                            <Button variant="danger"  size="sm" onClick={() => openReject(p.id)}>❌ Reject</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'approved' && (
          <div className="page-enter">
            <h2 className={styles.pageTitle}>Approved Projects ({approved.length})</h2>
            {approved.length === 0 ? <EmptyState icon="✅" title="No approved projects" desc="" /> : (
              <div className={styles.cardGrid}>{approved.map(p => <ProjectCard key={p.id} project={p} />)}</div>
            )}
          </div>
        )}

        {tab === 'rejected' && (
          <div className="page-enter">
            <h2 className={styles.pageTitle}>Rejected Projects ({rejected.length})</h2>
            {rejected.length === 0 ? <EmptyState icon="📋" title="No rejected projects" desc="" /> : (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Project</th><th>Student</th><th>Feedback Sent</th></tr></thead>
                  <tbody>
                    {rejected.map(p => (
                      <tr key={p.id}>
                        <td><strong>{p.title}</strong></td>
                        <td>{p.author}</td>
                        <td><span className={styles.feedbackPreview}>{p.feedback || '—'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </DashboardLayout>

      {/* Preview modal */}
      {previewProject && <ProjectModal project={previewProject} onClose={() => setPreviewProject(null)} />}

      {/* Reject modal */}
      {rejectModal && (
        <div className={styles.modalOverlay} onClick={(e) => e.target === e.currentTarget && setRejectModal(null)}>
          <div className={styles.rejectModal}>
            <div className={styles.rejectHeader}>
              <h3>Rejection Feedback</h3>
              <button className={styles.closeBtn} onClick={() => setRejectModal(null)}>✕</button>
            </div>
            <p>Please specify why this project is being rejected so the student can improve.</p>
            <textarea
              className={styles.feedbackInput}
              placeholder="e.g. Fix the GitHub README, add more comments to the code logic, improve the UI..."
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              rows={5}
            />
            <div className={styles.rejectActions}>
              <Button variant="ghost" onClick={() => setRejectModal(null)}>Cancel</Button>
              <Button variant="danger" onClick={confirmReject}>Confirm & Send Feedback</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
