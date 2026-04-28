/**
 * Invoice/InvoicePreview.jsx
 * ─────────────────────────────────────────────────────
 * The rendered invoice document.
 * This is what gets captured by html2canvas for the PDF.
 * Styled with plain inline / CSS module — no Tailwind —
 * so the output is deterministic during canvas capture.
 */
import { forwardRef } from 'react'
import { useInvoiceStore } from '@/store/invoiceStore'
import { formatCurrency, formatDate, numberToWords } from '@/utils/invoiceHelpers'
import styles from './InvoicePreview.module.css'

export const InvoicePreview = forwardRef(function InvoicePreview(_, ref) {
  const { seller, buyer, meta, logoUrl, getComputedTotals } = useInvoiceStore()
  const { lineDetails, subtotal, totalDiscount, taxableAmount, cgst, sgst, grandTotal } = getComputedTotals()
  const invDate = formatDate(meta.invoiceDate)
  const dueDate = formatDate(meta.dueDate)
  const amtWords = numberToWords(Math.round(grandTotal))

  // Debug logo URL
  console.log('InvoicePreview - logoUrl from store:', logoUrl)

  return (
    <div className={styles.paper} ref={ref}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.sellerBlock}>
          <div className={styles.logoCompanyRow}>
            {logoUrl && logoUrl.trim() && (
              <img 
                src={logoUrl} 
                alt="Company Logo" 
                className={styles.logo}
                onError={(e) => {
                  console.error('Logo failed to load:', logoUrl, e);
                  e.target.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('Logo loaded successfully:', logoUrl);
                }}
                style={{ 
                  maxWidth: '100px',
                  maxHeight: '64px',
                  objectFit: 'contain'
                }}
              />
            )}
            <div className={styles.companyInfo}>
              <h1 className={styles.companyName}>{seller.name || 'YOUR COMPANY NAME'}</h1>
              {seller.address && (
                <p className={styles.small}><strong>Address:</strong> {seller.address.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</p>
              )}
              <p className={styles.small}>
                {seller.gstin && <><strong>GSTIN:</strong> {seller.gstin.toUpperCase()}</>}
                {seller.pan  && <> &nbsp;|&nbsp; <strong>PAN:</strong> {seller.pan.toUpperCase()}</>}
              </p>
              <p className={styles.small}>
                {seller.phone && <><strong>Contact:</strong> {seller.phone}</>}
                {seller.email && seller.phone && <> | <strong>Email:</strong> {seller.email}</>}
                {seller.email && !seller.phone && <><strong>Email:</strong> {seller.email}</>}
                {seller.website && <> | {seller.website}</>}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.titleBlock}>
          <div className={styles.invoiceTitle}>TAX INVOICE</div>
          <div className={styles.metaTable}>
            <MetaRow label="Invoice No." value={<strong>{meta.invoiceNo || '—'}</strong>} />
            <MetaRow label="Date"        value={invDate} />
            <MetaRow label="Due Date"    value={dueDate} />
            {meta.placeOfSupply && <MetaRow label="Place of Supply" value={meta.placeOfSupply} />}
          </div>
        </div>
      </header>

      {/* ── Bill To / Invoice Detail ── */}
      <div className={styles.metaGrid}>
        <div className={styles.metaCell}>
          <p className={styles.cellLabel}>Bill To</p>
          <p className={styles.cellName}>{buyer.name || '—'}</p>
          {buyer.address && (
            <p className={styles.cellSub}>
              {buyer.address.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
            </p>
          )}
          {buyer.gstin  && <p className={styles.cellSub}><strong>GSTIN:</strong> {buyer.gstin.toUpperCase()}</p>}
          {buyer.state  && <p className={styles.cellSub}>State: {buyer.state}</p>}
        </div>

        <div className={styles.metaCell}>
          <p className={styles.cellLabel}>Invoice Details</p>
          <table className={styles.detailTable}>
            <tbody>
              <DetailRow label="Invoice No."     value={meta.invoiceNo || '—'} bold />
              <DetailRow label="Invoice Date"    value={invDate} />
              <DetailRow label="Due Date"        value={dueDate} />
              <DetailRow label="Place of Supply" value={meta.placeOfSupply || '—'} />
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Line Items Table ── */}
      <table className={styles.itemsTable}>
        <thead>
          <tr>
            <th className={styles.thNum}>Sr no.</th>
            <th className={styles.thDesc}>Description</th>
            <th className={styles.thR}>Unit Price</th>
            <th className={styles.thC}>Qty</th>
            <th className={styles.thR}>UOM</th>
            <th className={styles.thR}>Taxable</th>
            <th className={styles.thR}>CGST %<br /><span className={styles.thSub}>Amount</span></th>
            <th className={styles.thR}>SGST %<br /><span className={styles.thSub}>Amount</span></th>
            <th className={styles.thR}>Total</th>
          </tr>
        </thead>
        <tbody>
          {lineDetails.map((item, idx) => (
            <tr key={item.id} className={idx % 2 === 1 ? styles.rowEven : ''}>
              <td className={styles.tdNum}>{idx + 1}</td>
              <td className={styles.tdDesc}>
                {item.description || '—'}
              </td>
              <td className={styles.tdR}>{formatCurrency(item.unitPrice)}</td>
              <td className={styles.tdC}>{item.qty}</td>
              <td className={styles.tdUom}>{item.uom || '—'}</td>
              <td className={styles.tdR}>{formatCurrency(item.taxable)}</td>
              <td className={styles.tdR}>
                {item.gstRate / 2}%
                <span className={styles.taxAmt}><br />{formatCurrency(item.cgst)}</span>
              </td>
              <td className={styles.tdR}>
                {item.gstRate / 2}%
                <span className={styles.taxAmt}><br />{formatCurrency(item.sgst)}</span>
              </td>
              <td className={styles.tdR + ' ' + styles.lineTotal}>{formatCurrency(item.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className={styles.footRow}>
            <td colSpan={5} className={styles.footLabel}>TOTALS</td>
            <td className={styles.tdR + ' ' + styles.footVal}>{formatCurrency(taxableAmount)}</td>
            <td className={styles.tdR + ' ' + styles.footVal}>{formatCurrency(cgst)}</td>
            <td className={styles.tdR + ' ' + styles.footVal}>{formatCurrency(sgst)}</td>
            <td className={styles.tdR + ' ' + styles.footVal}>{formatCurrency(grandTotal)}</td>
          </tr>
        </tfoot>
      </table>

      {/* ── Bottom Section ── */}
      <div className={styles.bottomSection}>
        {/* Left: Amount in words + bank + notes */}
        <div className={styles.bottomLeft}>
          <p className={styles.amtWords}>
            <strong>Amount in Words:</strong> {amtWords} Rupees Only
          </p>

          {(seller.bankName || seller.accountNo) && (
            <div className={styles.bankBlock}>
              <p className={styles.blockLabel}>Bank Details</p>
              {seller.bankName  && <p className={styles.bankRow}><span>Bank</span><span>{seller.bankName}</span></p>}
              {seller.accountNo && <p className={styles.bankRow}><span>A/C No.</span><span>{seller.accountNo}</span></p>}
              {seller.ifsc      && <p className={styles.bankRow}><span>IFSC</span><span>{seller.ifsc.toUpperCase()}</span></p>}
              {seller.branch    && <p className={styles.bankRow}><span>Branch</span><span>{seller.branch}</span></p>}
            </div>
          )}

          {meta.notes && (
            <div className={styles.notesBlock}>
              <p className={styles.blockLabel}>Notes / Terms</p>
              <p className={styles.notesText}>{meta.notes}</p>
            </div>
          )}
        </div>

        {/* Right: Totals box */}
        <div className={styles.totalsBox}>
          <TotRow label="Taxable Amount" val={formatCurrency(taxableAmount)} />
          <TotRow label="CGST"           val={formatCurrency(cgst)} />
          <TotRow label="SGST"           val={formatCurrency(sgst)} />
          <TotRow label="Grand Total"    val={formatCurrency(grandTotal)} grand />
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.declaration}>
          <p className={styles.declLabel}>Declaration</p>
          <p className={styles.declText}>
            We declare that this invoice shows the actual price of the goods / services described
            and all particulars are true and correct to the best of our knowledge.
          </p>
        </div>
        <div className={styles.signBox}>
          <p className={styles.signFor}>From</p>
          <p className={styles.signCompany}>{seller.name || 'MOHITE ENTERPRISES'}</p>
          <p className={styles.signLine}>Authorised Signatory</p>
        </div>
      </footer>

      <p className={styles.generated}>This is a computer generated invoice</p>
    </div>
  )
})

// ── Small helpers ──────────────────────────────────────────────────────────
function MetaRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 10, padding: '2px 0', color: '#555' }}>
      <span>{label}</span><span>{value}</span>
    </div>
  )
}

function DetailRow({ label, value, bold }) {
  return (
    <tr>
      <td style={{ color: '#777', fontSize: 10, padding: '2px 0', paddingRight: 16 }}>{label}</td>
      <td style={{ fontSize: 10, fontWeight: bold ? 700 : 400, textAlign: 'right', padding: '2px 0' }}>{value}</td>
    </tr>
  )
}

function TotRow({ label, val, grand }) {
  return (
    <div className={`${styles.totRow} ${grand ? styles.totGrand : ''}`}>
      <span>{label}</span><span>{val}</span>
    </div>
  )
}
