/**
 * useInvoicePDF.js
 * ─────────────────────────────────
 * Hook that manages PDF generation state.
 * Decouples loading/error state from components.
 */
import { useState, useRef } from 'react'
import { generatePDF } from '@/utils/pdfGenerator'
import { useInvoiceStore } from '@/store/invoiceStore'

export function useInvoicePDF() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)
  const previewRef = useRef(null)
  const { meta } = useInvoiceStore()

  const downloadPDF = async () => {
    if (!previewRef.current) {
      setError('Invoice preview not found')
      return
    }
    setError(null)
    await generatePDF(
      previewRef.current,
      meta.invoiceNo || 'tax-invoice',
      () => setIsGenerating(true),
      (err) => {
        setIsGenerating(false)
        if (err) setError('PDF generation failed. Please try again.')
      }
    )
  }

  return { previewRef, downloadPDF, isGenerating, error }
}
