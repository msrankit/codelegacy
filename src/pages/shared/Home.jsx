import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProjectCard from '../../components/layout/ProjectCard';
import Button from '../../components/ui/Button';
import styles from './Home.module.css';

export default function Home() {
  const navigate = useNavigate();
  const { projects } = useApp();
  const featured = projects.filter(p => p.featured && p.status === 'approved').slice(0, 4);

  const stats = [
    { num: projects.filter(p => p.status === 'approved').length, label: 'Approved Projects' },
    { num: '38', label: 'Active Students' },
    { num: '12', label: 'Technologies' },
    { num: '96%', label: 'Approval Rate' },
  ];

  const howItWorks = [
    { icon: '📤', title: '1. Senior Submits', desc: 'Senior students upload their projects with description, tech stack, and optional contact info.' },
    { icon: '✅', title: '2. Teacher Reviews', desc: 'Faculty approve or reject submissions with constructive feedback.' },
    { icon: '🔍', title: '3. Junior Discovers', desc: 'Junior students browse, filter, and learn from approved projects.' },
    { icon: '🔒', title: '4. Privacy Control', desc: 'Seniors can make projects private — only visible to them and their teacher.' },
  ];

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🎓 KR Mangalam University</div>
          <h1>Where Code Meets <em>Legacy</em></h1>
          <p>Discover senior student projects, get inspired, and build your own coding legacy. A platform connecting juniors with seniors through knowledge sharing.</p>
          <div className={styles.heroActions}>
            <Button variant="white" size="lg" onClick={() => navigate('/browse')}>🔍 Browse Projects</Button>
            <Button variant="whiteOutline" size="lg" onClick={() => navigate('/register')}>Get Started →</Button>
          </div>
          <div className={styles.statsRow}>
            {stats.map((s, i) => (
              <div key={i} className={styles.heroStat}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroDecor}>
          {['Python', 'React', 'AI/ML', 'OpenCV', 'Node.js', 'TensorFlow'].map((t, i) => (
            <div key={t} className={styles.floatTag} style={{ animationDelay: `${i * 0.4}s` }}>{t}</div>
          ))}
        </div>
      </section>

      <div className={styles.container}>
        {/* Featured */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div>
              <h2>⭐ Featured Projects</h2>
              <p>Hand-picked by our faculty reviewers</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/browse')}>View All →</Button>
          </div>
          <div className={styles.grid}>{featured.map(p => <ProjectCard key={p.id} project={p} />)}</div>
        </section>

        {/* How it works */}
        <section className={styles.section}>
          <div className={styles.sectionHead}><h2>🚀 How It Works</h2></div>
          <div className={styles.howGrid}>
            {howItWorks.map((h, i) => (
              <div key={i} className={styles.howCard}>
                <div className={styles.howIcon}>{h.icon}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className={styles.cta}>
          <h2>Ready to share your project?</h2>
          <p>Join Code Legacy and inspire the next generation of developers at KRMU.</p>
          <div className={styles.ctaActions}>
            <Button variant="primary" size="lg" onClick={() => navigate('/register')}>Create Account</Button>
            <Button variant="ghost" size="lg" onClick={() => navigate('/browse')}>Browse First</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
