import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h2>Page Not Found</h2>
        <p>Looks like this page got lost in the codebase. Let's get you back on track.</p>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => navigate('/')}>Go Home</Button>
          <Button variant="ghost" onClick={() => navigate(-1)}>← Go Back</Button>
        </div>
      </div>
    </div>
  );
}
