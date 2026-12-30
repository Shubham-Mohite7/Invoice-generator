// Calculate with unrounded amounts. The preview formats each value separately.
export function computeInvoiceTotals(items) {
  let subtotal = 0, totalDiscount = 0, totalTax = 0

  const lineDetails = items.map(item => {
    const gross     = item.qty * item.unitPrice
    const discount  = gross * (item.discountPct / 100)
    const taxable   = gross - discount
    const gstAmt    = taxable * (item.gstRate / 100)
    const cgst      = gstAmt / 2
    const sgst      = gstAmt / 2
    const lineTotal = taxable + gstAmt

    subtotal      += gross
    totalDiscount += discount
    totalTax      += gstAmt

    return { ...item, gross, discount, taxable, gstAmt, cgst, sgst, lineTotal }
  })

  const taxableAmount = subtotal - totalDiscount
  const grandTotal    = taxableAmount + totalTax

  return {
    lineDetails,
    subtotal,
    totalDiscount,
    taxableAmount,
    cgst: totalTax / 2,
    sgst: totalTax / 2,
    totalTax,
    grandTotal,
  }
}

// ── Currency Formatter ──────────────────────────────────────────────────────
export function formatCurrency(amount, symbol = '₹') {
  if (isNaN(amount)) return `${symbol}0.00`
  return symbol + Math.abs(amount)
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
