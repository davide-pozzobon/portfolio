import styles from './Button.module.css';

// Pulsante del sito. variant: "primary" (pieno viola), "light" (bianco, testo scuro) oppure "ghost" (solo bordo).
export function Button({ variant = 'primary', icon = null, children, className = '', ...props }) {
  return (
    <button type="button" className={`${styles.button} ${styles[variant]} ${className}`} {...props}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
