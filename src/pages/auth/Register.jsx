import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { validateKRMUEmail } from '../../utils/helpers';
import Button from '../../components/ui/Button';
import styles from './Auth.module.css';

export default function Register() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'junior', dept: 'CSE', batch: '', semester: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    const emailV = validateKRMUEmail(form.email);
    if (!emailV.valid) e.email = emailV.error;
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.batch) e.batch = 'Batch year is required';
    if (form.role !== 'teacher' && !form.semester) e.semester = 'Semester is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          role: form.role,
          dept: form.dept,
          batch: form.batch,
          semester: form.role !== 'teacher' ? form.semester : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Registration failed');

      login(data.user, data.token);
      navigate(form.role === 'teacher' ? '/teacher-dashboard' : form.role === 'senior' ? '/senior-dashboard' : '/junior-dashboard');
    } catch (error) {
      setErrors(prev => ({ ...prev, submit: error.message }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.logo}>Code <span>Legacy</span></div>
          <h2>Create Account</h2>
          <p>Join with your KR Mangalam University email</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Role selector */}
          <div className={styles.formGroup}>
            <label>I am a…</label>
            <div className={styles.roleTabs}>
              {[
                { val: 'junior', icon: '🎓', label: 'Junior Student' },
                { val: 'senior', icon: '👨‍💻', label: 'Senior Student' },
                { val: 'teacher', icon: '👩‍🏫', label: 'Faculty / Teacher' },
              ].map(r => (
                <button type="button" key={r.val} className={`${styles.roleTab} ${form.role === r.val ? styles.activeRole : ''}`} onClick={() => set('role', r.val)}>
                  <span>{r.icon}</span>{r.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.grid2}>
            <div className={styles.formGroup}>
              <label>Full Name *</label>
              <input type="text" placeholder="e.g. Priya Singh" value={form.name} onChange={e => set('name', e.target.value)} className={errors.name ? styles.inputError : ''} />
              {errors.name && <span className={styles.error}>{errors.name}</span>}
            </div>
            <div className={styles.formGroup}>
              <label>Department *</label>
              <select value={form.dept} onChange={e => set('dept', e.target.value)}>
                <option>CSE</option><option>ECE</option><option>ME</option><option>CE</option><option>BCA</option><option>MCA</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>College Email * <span className={styles.hint}>Must be @krmu.edu.in</span></label>
            <input type="email" placeholder="yourname@krmu.edu.in" value={form.email} onChange={e => set('email', e.target.value)} className={errors.email ? styles.inputError : ''} />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
            {!errors.email && form.email && validateKRMUEmail(form.email).valid && (
              <span className={styles.success}>✅ Valid KRMU email</span>
            )}
          </div>

          <div className={styles.grid2}>
            <div className={styles.formGroup}>
              <label>Batch Year *</label>
              <select value={form.batch} onChange={e => set('batch', e.target.value)} className={errors.batch ? styles.inputError : ''}>
                <option value="">Select Batch</option>
                {['2020-24','2021-25','2022-26','2023-27','2024-28','2025-29'].map(b => <option key={b}>{b}</option>)}
              </select>
              {errors.batch && <span className={styles.error}>{errors.batch}</span>}
            </div>
            {form.role !== 'teacher' && (
              <div className={styles.formGroup}>
                <label>Current Semester *</label>
                <select value={form.semester} onChange={e => set('semester', e.target.value)} className={errors.semester ? styles.inputError : ''}>
                  <option value="">Select Sem</option>
                  {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                </select>
                {errors.semester && <span className={styles.error}>{errors.semester}</span>}
              </div>
            )}
          </div>

          <div className={styles.grid2}>
            <div className={styles.formGroup}>
              <label>Password *</label>
              <input type="password" placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} className={errors.password ? styles.inputError : ''} />
              {errors.password && <span className={styles.error}>{errors.password}</span>}
            </div>
            <div className={styles.formGroup}>
              <label>Confirm Password *</label>
              <input type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} className={errors.confirm ? styles.inputError : ''} />
              {errors.confirm && <span className={styles.error}>{errors.confirm}</span>}
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
            {loading ? '⏳ Creating Account…' : '🚀 Create Account'}
          </Button>
        </form>

        <p className={styles.switchLink}>
          Already have an account? <Link to="/login">Sign in →</Link>
        </p>
      </div>
    </div>
  );
}
