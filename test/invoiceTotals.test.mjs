import assert from 'node:assert/strict'
import test from 'node:test'
import { computeInvoiceTotals, formatCurrency } from '../src/utils/invoiceTotals.mjs'

const item = (qty, unitPrice, gstRate, discountPct = 0) =>
  ({ qty, unitPrice, gstRate, discountPct })

test('an empty invoice has no lines and zero totals', () => {
  assert.deepEqual(computeInvoiceTotals([]), {
    lineDetails: [], subtotal: 0, totalDiscount: 0, taxableAmount: 0,
    cgst: 0, sgst: 0, totalTax: 0, grandTotal: 0,
  })
})

test('applies discounts before GST and splits tax equally', () => {
  const first = Object.freeze({ id: 1, ...item(2, 100, 18, 10) })
  const totals = computeInvoiceTotals([first, item(1, 50, 5)])

  assert.deepEqual(totals.lineDetails[0], {
    ...first, gross: 200, discount: 20, taxable: 180,
    gstAmt: 32.4, cgst: 16.2, sgst: 16.2, lineTotal: 212.4,
  })
  assert.equal(totals.lineDetails[1].lineTotal, 52.5)
  assert.equal(totals.subtotal, 250)
  assert.equal(totals.totalDiscount, 20)
  assert.equal(totals.taxableAmount, 230)
  assert.equal(totals.cgst, 17.45)
  assert.equal(totals.sgst, 17.45)
  assert.equal(totals.totalTax, 34.9)
  assert.equal(totals.grandTotal, 264.9)
})

test('formats a fractional quantity and sub-paise tax at display time', () => {
  const totals = computeInvoiceTotals([item(1.25, 99.99, 18)])
  const [line] = totals.lineDetails

  // 124.9875 taxable + 22.49775 GST = 147.48525
  assert.equal(formatCurrency(line.taxable), '₹124.99')
  assert.equal(totals.totalTax, line.gstAmt)
  assert.equal(formatCurrency(line.gstAmt), '₹22.50')
  assert.equal(formatCurrency(line.cgst), '₹11.25')
  assert.equal(formatCurrency(line.sgst), '₹11.25')
  assert.equal(formatCurrency(line.lineTotal), '₹147.49')
  assert.equal(formatCurrency(totals.grandTotal), '₹147.49')
})

test('displayed lines add up to the displayed total for mixed 12% and 28% GST', () => {
  const totals = computeInvoiceTotals([item(1, 0.12, 12), item(0.5, 0.50, 28)])
  const amounts = totals.lineDetails.map(line => formatCurrency(line.lineTotal))

  assert.deepEqual(amounts, ['₹0.13', '₹0.32'])
  assert.equal(formatCurrency(totals.totalTax), '₹0.08')
  assert.equal(formatCurrency(totals.grandTotal), '₹0.45')
})

test('zero quantity, free and fully discounted lines leave only the exempt line', () => {
  const totals = computeInvoiceTotals([
    item(0, 50, 18), item(2, 0, 12), item(1, 100, 28, 100), item(3, 5, 0),
  ])
  assert.deepEqual(totals.lineDetails.map(line => line.lineTotal), [0, 0, 0, 15])
  assert.equal(totals.subtotal, 115)
  assert.equal(totals.totalDiscount, 100)
  assert.equal(totals.totalTax, 0)
  assert.equal(totals.grandTotal, 15)
})
