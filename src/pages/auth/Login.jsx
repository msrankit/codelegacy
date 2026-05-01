import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { validateKRMUEmail } from '../../utils/helpers';
import Button from '../../components/ui/Button';
import styles from './Auth.module.css';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', role: 'junior' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    const emailV = validateKRMUEmail(form.email);
    if (!emailV.valid) errs.email = emailV.error;
    if (!form.password) errs.password = 'Password is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email.trim().toLowerCase(), password: form.password, role: form.role }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');

      login(data.user, data.token);
      navigate(form.role === 'teacher' ? '/teacher-dashboard' : form.role === 'senior' ? '/senior-dashboard' : '/junior-dashboard');
    } catch (error) {
      setErrors(prev => ({ ...prev, submit: error.message }));
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (role) => {
    const demos = { junior: 'priya.singh@krmu.edu.in', senior: 'rahul.sharma@krmu.edu.in', teacher: 'amit.kumar@krmu.edu.in' };
    setForm({ email: demos[role], password: 'demo123', role });
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.logo}>Code <span>Legacy</span></div>
          <h2>Welcome Back</h2>
          <p>Sign in with your KR Mangalam University email</p>
        </div>

        {/* Demo quick login */}
        <div className={styles.demoBar}>
          <span>Demo quick login:</span>
          <button className={styles.demoBtn} onClick={() => quickLogin('junior')}>🎓 Junior</button>
          <button className={styles.demoBtn} onClick={() => quickLogin('senior')}>👨‍💻 Senior</button>
          <button className={styles.demoBtn} onClick={() => quickLogin('teacher')}>👩‍🏫 Teacher</button>
        </div>

        <div className={styles.roleTabs}>
          {[
            { val: 'junior', icon: '🎓', label: 'Junior' },
            { val: 'senior', icon: '👨‍💻', label: 'Senior' },
            { val: 'teacher', icon: '👩‍🏫', label: 'Teacher' },
          ].map(r => (
            <button type="button" key={r.val} className={`${styles.roleTab} ${form.role === r.val ? styles.activeRole : ''}`} onClick={() => set('role', r.val)}>
              <span>{r.icon}</span>{r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>College Email</label>
            <input type="email" placeholder="yourname@krmu.edu.in" value={form.email} onChange={e => set('email', e.target.value)} className={errors.email ? styles.inputError : ''} />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
            {!errors.email && form.email && validateKRMUEmail(form.email).valid && (
              <span className={styles.success}>✅ Valid KRMU email</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} className={errors.password ? styles.inputError : ''} />
            {errors.password && <span className={styles.error}>{errors.password}</span>}
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
            {loading ? '⏳ Signing in…' : 'Sign In →'}
          </Button>
        </form>

        <p className={styles.switchLink}>
          Don't have an account? <Link to="/register">Register →</Link>
        </p>
      </div>
    </div>
  );
}
