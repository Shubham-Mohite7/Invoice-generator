/**
 * Form/LineItemsForm.jsx
 * ─────────────────────────────────────────
 * Editable line items table with running totals sidebar.
 */
import { useInvoiceStore } from '@/store/invoiceStore'
import { SectionHeader } from '@/components/UI'
import { formatCurrency, GST_RATES, clamp } from '@/utils/invoiceHelpers'
import styles from './LineItemsForm.module.css'

export function LineItemsForm() {
  const { items, addItem, removeItem, updateItem, getComputedTotals } = useInvoiceStore()
  const { subtotal, totalDiscount, taxableAmount, cgst, sgst, totalTax, grandTotal } = getComputedTotals()

  const upd = (id, field) => (e) => {
    let val = e.target.value
    if (['qty', 'unitPrice', 'discountPct', 'gstRate'].includes(field)) {
      val = parseFloat(val) || 0
      if (field === 'discountPct') val = clamp(val, 0, 100)
      if (field === 'qty') val = Math.max(1, Math.floor(val))
    }
    updateItem(id, field, val)
  }

  return (
    <section aria-label="Line Items">
      <SectionHeader
        action={<span onClick={addItem} style={{ cursor: 'pointer' }}>+ Add Item</span>}
      >
        Line Items
      </SectionHeader>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colNum}>#</th>
              <th className={styles.colDesc}>Description</th>
              <th className={styles.colAmt}>Unit Price</th>
              <th className={styles.colNum}>Qty</th>
              <th className={styles.colUom}>UOM</th>
              <th className={styles.colGst}>GST%</th>
              <th className={styles.colAmt}>Amount</th>
              <th className={styles.colDel} />
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => {
              const taxable = item.qty * item.unitPrice * (1 - item.discountPct / 100)
              const total = taxable * (1 + item.gstRate / 100)
              return (
                <tr key={item.id}>
                  <td className={styles.colNum + ' ' + styles.idx}>{idx + 1}</td>

                  <td className={styles.colDesc}>
                    <input
                      className={styles.cellInput}
                      value={item.description}
                      onChange={upd(item.id, 'description')}
                      placeholder="Product / Service"
                    />
                  </td>

                  <td className={styles.colAmt}>
                    <input
                      className={styles.cellInput + ' ' + styles.right}
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={upd(item.id, 'unitPrice')}
                    />
                  </td>

                  <td className={styles.colNum}>
                    <input
                      className={styles.cellInput + ' ' + styles.right}
                      type="number"
                      min="1"
                      step="1"
                      value={item.qty}
                      onChange={upd(item.id, 'qty')}
                    />
                  </td>

                  <td className={styles.colUom}>
                    <select
                      className={styles.cellInput + ' ' + styles.right}
                      value={item.uom || 'Nos'}
                      onChange={upd(item.id, 'uom')}
                    >
                      <option value="Nos">Nos</option>
                      <option value="Sq">Sq</option>
                      <option value="Ft">Ft</option>
                      <option value="Running feet">Running feet</option>
                      <option value="Metre">Metre</option>
                      <option value="Ft">Ft</option>
                    </select>
                  </td>

                  <td className={styles.colGst}>
                    <select
                      className={styles.cellSelect}
                      value={item.gstRate}
                      onChange={upd(item.id, 'gstRate')}
                    >
                      {GST_RATES.map(r => (
                        <option key={r} value={r}>{r}%</option>
                      ))}
                    </select>
                  </td>

                  <td className={styles.colAmt + ' ' + styles.totalCell}>
                    {formatCurrency(total)}
                  </td>

                  <td className={styles.colDel}>
                    <button
                      className={styles.delBtn}
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                      disabled={items.length === 1}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className={styles.totals}>
        <div className={styles.totalsGrid}>
          <TotalRow label="Subtotal"        value={subtotal} />
          <TotalRow label="Discount"        value={totalDiscount} prefix="-" muted />
          <TotalRow label="Taxable Amount"  value={taxableAmount} />
          <TotalRow label="CGST"            value={cgst} />
          <TotalRow label="SGST"            value={sgst} />
          <TotalRow label="Total Tax"       value={totalTax} muted />
          <TotalRow label="Grand Total"     value={grandTotal} grand />
        </div>
      </div>
    </section>
  )
}

function TotalRow({ label, value, grand, muted, prefix = '' }) {
  return (
    <div className={`${styles.totalRow} ${grand ? styles.grandRow : ''} ${muted ? styles.mutedRow : ''}`}>
      <span>{label}</span>
      <span>{prefix}{formatCurrency(value)}</span>
    </div>
  )
}
