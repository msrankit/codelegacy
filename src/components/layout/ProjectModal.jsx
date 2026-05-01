import { useEffect } from 'react';
import { Tag, LevelTag, TechPill, Badge } from '../ui/Misc';
import Button from '../ui/Button';
import styles from './ProjectModal.module.css';

export default function ProjectModal({ project: p, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handler); };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <div>
            <div className={styles.tagRow}>
              <Tag dept={p.dept} />
              <LevelTag level={p.level} />
              {p.private && <Badge status="private" />}
              <Badge status={p.status} />
            </div>
            <h2 className={styles.title}>{p.title}</h2>
            <p className={styles.author}>By <strong>{p.author}</strong> · {p.batch} · {p.year}</p>
          </div>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <div className={styles.body}>
          <section className={styles.section}>
            <h4>Description</h4>
            <p>{p.desc}</p>
          </section>

          <section className={styles.section}>
            <h4>Technologies Used</h4>
            <div className={styles.techs}>{p.techs.map(t => <TechPill key={t} tech={t} />)}</div>
          </section>

          <div className={styles.grid2}>
            <section className={styles.section}>
              <h4>Department</h4>
              <p>{{ CS: 'Computer Science', AI: 'AI / ML', WEB: 'Web Dev', Design: 'Design' }[p.dept]}</p>
            </section>
            <section className={styles.section}>
              <h4>Difficulty</h4>
              <p>{p.level}</p>
            </section>
          </div>

          {p.github && (
            <section className={styles.section}>
              <h4>GitHub Repository</h4>
              <a href={p.github} target="_blank" rel="noreferrer" className={styles.link}>
                🔗 View on GitHub →
              </a>
            </section>
          )}

          {!p.private && p.phone && (
            <section className={styles.section}>
              <h4>📞 Contact Senior Student</h4>
              <div className={styles.contactBox}>
                <div className={styles.contactName}>{p.author}</div>
                <div className={styles.contactPhone}>{p.phone}</div>
                <p className={styles.contactNote}>Reach out for guidance, collaboration, or questions about this project.</p>
              </div>
            </section>
          )}

          {p.private && (
            <div className={styles.privateNote}>🔒 This project is set to private. Contact information is hidden.</div>
          )}

          {p.feedback && (
            <section className={styles.section}>
              <h4>📋 Teacher Feedback</h4>
              <div className={styles.feedbackBox}>{p.feedback}</div>
            </section>
          )}

          <div className={styles.statsRow}>
            <div className={styles.stat}><span>{p.views}</span><label>Views</label></div>
            <div className={styles.stat}><span>{p.saves}</span><label>Saves</label></div>
            <div className={styles.stat}><span>{p.year}</span><label>Year</label></div>
          </div>
        </div>

        <div className={styles.footer}>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
