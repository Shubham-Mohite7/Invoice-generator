/**
 * App.jsx
 * ─────────────────────────────────────────────────────
 * Root layout: left form panel + right live preview.
 * Download button wired to useInvoicePDF hook.
 */
import { Toaster, toast } from 'react-hot-toast'
import { useInvoicePDF } from '@/hooks/useInvoicePDF'
import { useInvoiceStore } from '@/store/invoiceStore'

import { SellerForm }    from '@/components/Form/SellerForm'
import { BuyerForm }     from '@/components/Form/BuyerForm'
import { MetaForm }      from '@/components/Form/MetaForm'
import { LineItemsForm } from '@/components/Form/LineItemsForm'
import { InvoicePreview } from '@/components/Invoice/InvoicePreview'
import { Button }        from '@/components/UI'

import styles from './App.module.css'

export default function App() {
  const { previewRef, downloadPDF, isGenerating } = useInvoicePDF()
  const { resetInvoice } = useInvoiceStore()

  const handleDownload = async () => {
    const tid = toast.loading('Generating PDF…', { duration: 30000 })
    await downloadPDF()
    toast.dismiss(tid)
    toast.success('Invoice downloaded!')
  }

  const handleReset = () => {
    if (window.confirm('Reset all invoice data? This cannot be undone.')) {
      resetInvoice()
      toast.success('Invoice reset.')
    }
  }

  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: 'IBM Plex Mono, Courier New, monospace',
            fontSize: '12px',
            background: '#111',
            color: '#fff',
            border: '1px solid #333',
          },
        }}
      />

      <div className={styles.app}>
        {/* ── Left: Form Panel ── */}
        <aside className={styles.formPanel} aria-label="Invoice Form">
          <div className={styles.formHeader}>
            <span className={styles.appTitle}>GST Invoice Generator</span>
            <button className={styles.resetBtn} onClick={handleReset}>Reset</button>
          </div>

          <SellerForm />
          <MetaForm />
          <BuyerForm />
          <LineItemsForm />

          <div className={styles.downloadArea}>
            <Button
              variant="primary"
              size="lg"
              className={styles.downloadBtn}
              onClick={handleDownload}
              loading={isGenerating}
            >
              {isGenerating ? 'Generating…' : '⬇  Download PDF Invoice'}
            </Button>
            <p className={styles.downloadHint}>A4 · CGST + SGST · High Resolution</p>
          </div>
        </aside>

        {/* ── Right: Live Preview ── */}
        <main className={styles.previewPanel} aria-label="Invoice Preview">
          <div className={styles.previewHeader}>
            <span className={styles.previewLabel}>Live Preview</span>
            <span className={styles.previewBadge}>CGST + SGST</span>
          </div>
          <div className={styles.previewScroll}>
            <div className={styles.previewShadow}>
              <InvoicePreview ref={previewRef} />
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
