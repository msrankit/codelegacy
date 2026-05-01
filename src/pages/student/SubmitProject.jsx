import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Button from '../../components/ui/Button';
import styles from './SubmitProject.module.css';
import { DEPT_LIST, LEVELS } from '../../data/mockData';

export default function SubmitProject() {
  const { user, addProject } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '', dept: '', level: 'Beginner', techs: '', desc: '',
    phone: '', github: '', isPrivate: false, comments: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.title.trim())  e.title = 'Project title is required';
    if (!form.dept)          e.dept  = 'Please select a category';
    if (!form.techs.trim())  e.techs = 'List at least one technology';
    if (!form.desc.trim() || form.desc.trim().length < 30) e.desc = 'Description must be at least 30 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      addProject({
        title:    form.title.trim(),
        dept:     form.dept,
        level:    form.level,
        techs:    form.techs.split(',').map(t => t.trim()).filter(Boolean),
        desc:     form.desc.trim(),
        phone:    form.phone.trim() || null,
        github:   form.github.trim() || null,
        private:  form.isPrivate,
        author:   user?.name || 'Unknown',
        authorId: user?.id,
        year:     new Date().getFullYear().toString(),
        batch:    user?.batch || '2022-26',
      });
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>🎉</div>
          <h2>Project Submitted!</h2>
          <p>Your project has been sent for teacher review. You'll be notified once it's approved or feedback is shared.</p>
          <div className={styles.successActions}>
            <Button variant="primary" onClick={() => navigate('/senior-dashboard')}>Go to Dashboard</Button>
            <Button variant="ghost" onClick={() => { setSubmitted(false); setForm({ title:'', dept:'', level:'Beginner', techs:'', desc:'', phone:'', github:'', isPrivate:false, comments:'' }); }}>Submit Another</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Submit Your Project</h1>
          <p>Share your work with junior students. Your teacher will review it before it goes public.</p>
        </div>

        <div className={styles.layout}>
          {/* Form */}
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>📋 Basic Information</h3>

              <div className={styles.formGroup}>
                <label>Project Title *</label>
                <input type="text" placeholder="e.g. Smart Attendance System using Face Recognition" value={form.title} onChange={e => set('title', e.target.value)} className={errors.title ? styles.inputError : ''} />
                {errors.title && <span className={styles.error}>{errors.title}</span>}
              </div>

              <div className={styles.grid2}>
                <div className={styles.formGroup}>
                  <label>Category *</label>
                  <select value={form.dept} onChange={e => set('dept', e.target.value)} className={errors.dept ? styles.inputError : ''}>
                    <option value="">Select category</option>
                    <option value="CS">Computer Science</option>
                    <option value="AI">AI / ML</option>
                    <option value="WEB">Web Dev</option>
                    <option value="Design">Design</option>
                  </select>
                  {errors.dept && <span className={styles.error}>{errors.dept}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label>Difficulty Level</label>
                  <select value={form.level} onChange={e => set('level', e.target.value)}>
                    {LEVELS.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Technologies Used * <span className={styles.hint}>comma-separated</span></label>
                <input type="text" placeholder="e.g. Python, React, TensorFlow, MySQL" value={form.techs} onChange={e => set('techs', e.target.value)} className={errors.techs ? styles.inputError : ''} />
                {errors.techs && <span className={styles.error}>{errors.techs}</span>}
                {form.techs && (
                  <div className={styles.pillPreview}>
                    {form.techs.split(',').map(t => t.trim()).filter(Boolean).map(t => (
                      <span key={t} className={styles.pill}>{t}</span>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Project Description * <span className={styles.hint}>min 30 characters</span></label>
                <textarea
                  rows={5}
                  placeholder="Describe what your project does, the problem it solves, interesting technical challenges you faced, and what you learned..."
                  value={form.desc}
                  onChange={e => set('desc', e.target.value)}
                  className={errors.desc ? styles.inputError : ''}
                />
                <div className={styles.charCount} style={{ color: form.desc.length < 30 ? 'var(--red)' : 'var(--green)' }}>
                  {form.desc.length} chars {form.desc.length < 30 ? `(${30 - form.desc.length} more needed)` : '✓'}
                </div>
                {errors.desc && <span className={styles.error}>{errors.desc}</span>}
              </div>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>🔗 Links & Contact</h3>

              <div className={styles.grid2}>
                <div className={styles.formGroup}>
                  <label>GitHub Repository <span className={styles.optional}>optional</span></label>
                  <input type="url" placeholder="https://github.com/username/repo" value={form.github} onChange={e => set('github', e.target.value)} />
                </div>
                <div className={styles.formGroup}>
                  <label>Contact Phone <span className={styles.optional}>optional — for juniors</span></label>
                  <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Additional Comments for Reviewer <span className={styles.optional}>optional</span></label>
                <textarea rows={3} placeholder="Any specific instructions for your teacher reviewer..." value={form.comments} onChange={e => set('comments', e.target.value)} />
              </div>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>📁 Project Files</h3>
              <div className={styles.uploadZone} onClick={() => alert('File upload would be available in the full backend version.')}>
                <div className={styles.uploadIcon}>📁</div>
                <div><strong>Drag & drop files here or click to browse</strong></div>
                <div className={styles.uploadNote}>.PDF or .ZIP format · Max 25 MB</div>
              </div>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>🔒 Privacy</h3>
              <div className={styles.toggleRow}>
                <div>
                  <div className={styles.toggleLabel}>Make this project private</div>
                  <div className={styles.toggleDesc}>Only you and your teacher can see it. Juniors won't be able to browse it.</div>
                </div>
                <button
                  type="button"
                  className={`${styles.toggle} ${form.isPrivate ? styles.toggleOn : ''}`}
                  onClick={() => set('isPrivate', !form.isPrivate)}
                />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
              {loading ? '⏳ Submitting…' : '📤 Submit for Review'}
            </Button>
          </form>

          {/* Sidebar tips */}
          <aside className={styles.tips}>
            <div className={styles.tipCard}>
              <h4>💡 Tips for Approval</h4>
              <ul>
                <li>Write a clear, detailed description</li>
                <li>List all technologies you used</li>
                <li>Include a GitHub link if available</li>
                <li>Add your phone if juniors can contact you</li>
                <li>Make it public so more students benefit</li>
              </ul>
            </div>
            <div className={styles.tipCard}>
              <h4>⏱️ Review Process</h4>
              <p>Your teacher will review the project within <strong>1–2 days</strong>. You'll receive feedback if it needs changes before approval.</p>
            </div>
            <div className={styles.tipCard}>
              <h4>🔒 Privacy Note</h4>
              <p>Private projects are only visible to you and your assigned teacher. You can change this setting anytime from your dashboard.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
