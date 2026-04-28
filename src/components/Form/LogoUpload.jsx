/**
 * Form/LogoUpload.jsx
 * ─────────────────────────────────────────
 * Handles logo file selection, preview, and removal.
 * Converts image to base64 and stores in Zustand.
 */
import { useRef } from 'react'
import { useInvoiceStore } from '@/store/invoiceStore'
import styles from './LogoUpload.module.css'

const MAX_SIZE_MB = 2

export function LogoUpload() {
  const inputRef = useRef(null)
  const { logoUrl, setLogo, removeLogo } = useInvoiceStore()

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(`Logo must be under ${MAX_SIZE_MB}MB`)
      return
    }

    const reader = new FileReader()
    reader.onload = (ev) => setLogo(ev.target.result)
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleRemove = (e) => {
    e.stopPropagation()
    removeLogo()
  }

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.zone}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Upload company logo"
      >
        <div className={styles.thumb}>
          {logoUrl
            ? <img src={logoUrl} alt="Company logo" className={styles.logoImg} />
            : <span className={styles.logoPlaceholder}>LOGO</span>
          }
        </div>

        <div className={styles.info}>
          <p className={styles.primary}>
            {logoUrl ? 'Click to replace logo' : 'Click to upload logo'}
          </p>
          <p className={styles.secondary}>PNG, JPG or SVG — max {MAX_SIZE_MB}MB</p>
          {logoUrl && (
            <button className={styles.removeBtn} onClick={handleRemove}>
              × Remove Logo
            </button>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleFile}
        className={styles.hiddenInput}
        aria-hidden="true"
      />
    </div>
  )
}
