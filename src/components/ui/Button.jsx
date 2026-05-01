import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', size = 'md', fullWidth, onClick, type = 'button', disabled, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.btn} ${styles[variant]} ${styles[size]} ${fullWidth ? styles.full : ''} ${className}`}
    >
      {children}
    </button>
  );
}
