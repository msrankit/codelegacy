export const VALID_DOMAIN = 'krmu.edu.in';

export const validateKRMUEmail = (email) => {
  if (!email) return { valid: false, error: 'Email is required' };
  const trimmed = email.trim().toLowerCase();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed)) return { valid: false, error: 'Enter a valid email address' };
  if (!trimmed.endsWith(`@${VALID_DOMAIN}`)) return { valid: false, error: `Only @${VALID_DOMAIN} emails are allowed` };
  return { valid: true, error: null };
};

export const detectRoleFromEmail = (email) => {
  // Simple heuristic: emails with "dr." or certain patterns suggest teacher
  // In real app this would come from backend
  return null; // user selects manually
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const getDeptColor = (dept) => {
  const map = { CS: 'blue', AI: 'purple', WEB: 'green', Design: 'pink' };
  return map[dept] || 'blue';
};

export const getStatusBadge = (status) => {
  const map = {
    approved: { label: 'Approved', icon: '✅', cls: 'badge-approved' },
    pending:  { label: 'Pending',  icon: '⏳', cls: 'badge-pending' },
    rejected: { label: 'Rejected', icon: '❌', cls: 'badge-rejected' },
  };
  return map[status] || map.pending;
};
