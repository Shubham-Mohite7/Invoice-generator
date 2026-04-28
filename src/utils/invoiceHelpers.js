/**
 * invoiceHelpers.js
 * ─────────────────────────────────────────
 * Pure utility functions. No side effects.
 * Easy to unit-test independently.
 */

// ── Currency Formatter ──────────────────────────────────────────────────────
export function formatCurrency(amount, symbol = '₹') {
  if (isNaN(amount)) return `${symbol}0.00`
  return symbol + Math.abs(amount)
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// ── Number to Indian Words ──────────────────────────────────────────────────
const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
]
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

function belowHundred(n) {
  if (!n) return ''
  if (n < 20) return ONES[n] + ' '
  return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '') + ' '
}

export function numberToWords(amount) {
  let n = Math.round(amount)
  if (n === 0) return 'Zero'
  let result = ''
  if (n >= 10_000_000) { result += belowHundred(Math.floor(n / 10_000_000)) + 'Crore '; n %= 10_000_000 }
  if (n >= 100_000)    { result += belowHundred(Math.floor(n / 100_000))    + 'Lakh ';  n %= 100_000 }
  if (n >= 1_000)      { result += belowHundred(Math.floor(n / 1_000))      + 'Thousand '; n %= 1_000 }
  if (n >= 100)        { result += ONES[Math.floor(n / 100)] + ' Hundred '; n %= 100 }
  result += belowHundred(n)
  return result.trim()
}

// ── Invoice Number Generator ────────────────────────────────────────────────
export function generateInvoiceNumber() {
  const year  = new Date().getFullYear()
  const month = String(new Date().getMonth() + 1).padStart(2, '0')
  const rand  = String(Math.floor(Math.random() * 900) + 100)
  return `INV-${year}${month}-${rand}`
}

// ── Date Formatter ──────────────────────────────────────────────────────────
export function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

// ── GST Rate Options ────────────────────────────────────────────────────────
export const GST_RATES = [0, 5, 12, 18, 28]

// ── Indian State List ───────────────────────────────────────────────────────
export const INDIAN_STATES = [
  { code: '01', name: 'Jammu & Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra & Nagar Haveli and Daman & Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman & Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
].map(s => ({ ...s, label: `${s.name} (${s.code})` }))

// ── GSTIN Validator ─────────────────────────────────────────────────────────
export function validateGSTIN(gstin) {
  if (!gstin) return true // optional
  const re = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/
  return re.test(gstin.toUpperCase())
}

// ── PAN Validator ───────────────────────────────────────────────────────────
export function validatePAN(pan) {
  if (!pan) return true
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase())
}

// ── Clamp number ────────────────────────────────────────────────────────────
export function clamp(val, min, max) {
  return Math.min(Math.max(Number(val) || 0, min), max)
}
