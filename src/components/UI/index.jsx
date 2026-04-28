/**
 * UI/index.jsx
 * ─────────────────────────────────────────────
 * Shared design-system primitives.
 * All form inputs, labels, buttons live here.
 */
import styles from './UI.module.css'
import clsx from 'clsx'

// ── Section Header ──────────────────────────────────────────────────────────
export function SectionHeader({ children, action }) {
  return (
    <div className={styles.sectionHeader}>
      <span>{children}</span>
      {action && <span className={styles.sectionAction}>{action}</span>}
    </div>
  )
}

// ── Field (label + input wrapper) ───────────────────────────────────────────
export function Field({ label, children, full, className }) {
  return (
    <div className={clsx(styles.field, full && styles.full, className)}>
      {label && <label className={styles.label}>{label}</label>}
      {children}
    </div>
  )
}

// ── Text Input ──────────────────────────────────────────────────────────────
export function Input({ className, ...props }) {
  return <input className={clsx(styles.input, className)} {...props} />
}

// ── Textarea ────────────────────────────────────────────────────────────────
export function Textarea({ rows = 2, className, ...props }) {
  return <textarea rows={rows} className={clsx(styles.textarea, className)} {...props} />
}

// ── Select ──────────────────────────────────────────────────────────────────
export function Select({ options, className, ...props }) {
  return (
    <select className={clsx(styles.select, className)} {...props}>
      {options.map(opt => (
        <option key={opt.value ?? opt} value={opt.value ?? opt}>
          {opt.label ?? opt}
        </option>
      ))}
    </select>
  )
}

// ── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'default', size = 'md', loading, className, ...props }) {
  return (
    <button
      className={clsx(
        styles.btn,
        styles[`btn_${variant}`],
        styles[`btn_${size}`],
        loading && styles.btn_loading,
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <span className={styles.spinner} /> : children}
    </button>
  )
}

// ── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ children, variant = 'default' }) {
  return <span className={clsx(styles.badge, styles[`badge_${variant}`])}>{children}</span>
}

// ── Divider ─────────────────────────────────────────────────────────────────
export function Divider() {
  return <hr className={styles.divider} />
}
