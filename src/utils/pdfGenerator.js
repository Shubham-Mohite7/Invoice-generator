/**
 * pdfGenerator.js
 * ─────────────────────────────────────────────────────────────
 * Renders the invoice DOM node to a high-quality A4 PDF.
 * Isolated here so the PDF engine can be swapped later
 * (e.g. Puppeteer on a Node server, React-PDF, etc.)
 * without touching any React component.
 */
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

/**
 * @param {HTMLElement} element  - The invoice DOM node to capture
 * @param {string}      filename - Output filename (no extension)
 * @param {Function}    onStart  - Called when generation begins
 * @param {Function}    onDone   - Called when generation finishes (success or fail)
 */
export async function generatePDF(element, filename = 'tax-invoice', onStart, onDone) {
  try {
    onStart?.()

    // Temporarily expand element for full render
    const original = {
      width:    element.style.width,
      maxWidth: element.style.maxWidth,
      overflow: element.style.overflow,
    }
    element.style.width    = '794px'
    element.style.maxWidth = 'none'
    element.style.overflow = 'visible'

    await new Promise(r => setTimeout(r, 100)) // let browser repaint

    const canvas = await html2canvas(element, {
      scale:           2.5,
      useCORS:         true,
      allowTaint:      true,
      backgroundColor: '#ffffff',
      logging:         false,
      windowWidth:     794,
    })

    // Restore element styles
    element.style.width    = original.width
    element.style.maxWidth = original.maxWidth
    element.style.overflow = original.overflow

    const imgData   = canvas.toDataURL('image/jpeg', 0.98)
    const pdfWidth  = 210   // A4 mm
    const pdfHeight = 297   // A4 mm
    const canvasAspect = canvas.height / canvas.width
    const contentHeight = pdfWidth * canvasAspect

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit:        'mm',
      format:      'a4',
    })

    // If content fits one page
    if (contentHeight <= pdfHeight) {
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, contentHeight)
    } else {
      // Multi-page support
      let position = 0
      let remaining = contentHeight
      while (remaining > 0) {
        pdf.addImage(imgData, 'JPEG', 0, -position, pdfWidth, contentHeight)
        remaining -= pdfHeight
        position  += pdfHeight
        if (remaining > 0) pdf.addPage()
      }
    }

    pdf.save(`${filename}.pdf`)
    onDone?.(null)
  } catch (err) {
    console.error('[pdfGenerator] Error:', err)
    onDone?.(err)
  }
}
