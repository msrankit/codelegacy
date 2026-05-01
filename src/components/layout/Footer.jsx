import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>Code <em>Legacy</em></span>
          <p>KR Mangalam University · Department of CSE</p>
        </div>
        <div className={styles.links}>
          <div className={styles.col}>
            <h5>Platform</h5>
            <a href="/">Home</a>
            <a href="/browse">Browse Projects</a>
            <a href="/register">Register</a>
          </div>
          <div className={styles.col}>
            <h5>Roles</h5>
            <span>Senior Students</span>
            <span>Junior Students</span>
            <span>Faculty / Teachers</span>
          </div>
          <div className={styles.col}>
            <h5>Info</h5>
            <span>Only @krmu.edu.in emails</span>
            <span>Projects reviewed by faculty</span>
            <span>Privacy controls for seniors</span>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Code Legacy · KR Mangalam University</span>
        <span>Made with ❤️ by CSE students</span>
      </div>
    </footer>
  );
}
