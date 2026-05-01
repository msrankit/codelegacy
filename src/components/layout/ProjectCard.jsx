import { useState } from 'react';
import { Tag, LevelTag, TechPill, Badge } from '../ui/Misc';
import Button from '../ui/Button';
import ProjectModal from './ProjectModal';
import styles from './ProjectCard.module.css';
import { useApp } from '../../context/AppContext';

export default function ProjectCard({ project, showActions, onTogglePrivacy, compact }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { savedProjects, toggleSave, user } = useApp();
  const saved = savedProjects.includes(project.id);

  return (
    <>
      <div className={`${styles.card} ${compact ? styles.compact : ''}`}>
        <div className={styles.cardTop}>
          <div className={styles.tagRow}>
            <Tag dept={project.dept} />
            <LevelTag level={project.level} />
            {project.private && <Badge status="private" />}
          </div>
          {user?.role === 'junior' && (
            <button className={`${styles.saveBtn} ${saved ? styles.saved : ''}`} onClick={() => toggleSave(project.id)} title={saved ? 'Unsave' : 'Save'}>
              {saved ? '🔖' : '📌'}
            </button>
          )}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.desc}</p>

        <div className={styles.techs}>
          {project.techs.slice(0, 4).map(t => <TechPill key={t} tech={t} />)}
          {project.techs.length > 4 && <span className={styles.moreTech}>+{project.techs.length - 4}</span>}
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.meta}>
            <span className={styles.author}>By <strong>{project.author}</strong></span>
            <span className={styles.year}>{project.year}</span>
          </div>
          {project.status !== 'pending' && <Badge status={project.status} />}
        </div>

        <div className={styles.actions}>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(true)} fullWidth>
            View Project →
          </Button>
          {showActions && (
            <Button variant="secondary" size="sm" onClick={() => onTogglePrivacy(project.id)}>
              {project.private ? '🔓 Public' : '🔒 Private'}
            </Button>
          )}
        </div>
      </div>

      {modalOpen && <ProjectModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  );
}
