# GST Invoice Generator

Industrial-grade, scalable GST Tax Invoice Generator (CGST + SGST).  
Built with React 18 + Vite + Zustand. PDF download via jsPDF + html2canvas.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

Run `npm test` with Node.js 18 or later to check GST, discounts and currency rounding.

---

## Project Structure

```
gst-invoice-app/
├── src/
│   ├── components/
│   │   ├── Form/
│   │   │   ├── LogoUpload.jsx        # Logo upload + preview
│   │   │   ├── LogoUpload.module.css
│   │   │   ├── SellerForm.jsx        # Your company details
│   │   │   ├── BuyerForm.jsx         # Buyer / Bill To
│   │   │   ├── MetaForm.jsx          # Invoice no, dates, supply
│   │   │   ├── LineItemsForm.jsx     # Items table + totals
│   │   │   ├── LineItemsForm.module.css
│   │   │   └── Form.module.css
│   │   ├── Invoice/
│   │   │   ├── InvoicePreview.jsx    # Rendered invoice (captured for PDF)
│   │   │   └── InvoicePreview.module.css
│   │   └── UI/
│   │       ├── index.jsx             # Design system primitives
│   │       └── UI.module.css
│   ├── hooks/
│   │   └── useInvoicePDF.js          # PDF generation hook
│   ├── store/
│   │   └── invoiceStore.js           # Zustand global state
│   ├── utils/
│   │   ├── invoiceHelpers.js         # Format, validate, number-to-words
│   │   ├── invoiceTotals.mjs         # Line and invoice totals, currency formatting
│   │   └── pdfGenerator.js           # jsPDF + html2canvas PDF engine
│   ├── styles/
│   │   └── global.css                # CSS variables + base reset
│   ├── App.jsx                       # Root layout
│   ├── App.module.css
│   └── main.jsx                      # Entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## How to Download the PDF

1. Fill in your company details, buyer details and line items
2. Click **"⬇ Download PDF Invoice"** at the bottom of the left panel
3. The PDF downloads automatically as `INV-XXXXXX.pdf`

---

## Scaling Guide

| What you want to add          | Where to add it                          |
|-------------------------------|------------------------------------------|
| New invoice field             | `invoiceStore.js` → component form       |
| New PDF layout / template     | Duplicate `InvoicePreview.jsx`           |
| IGST mode toggle              | Add `gstMode` to store, update preview   |
| Save drafts to localStorage   | Middleware in `invoiceStore.js`          |
| Backend API save              | New `src/services/invoiceService.js`     |
| Multi-currency support        | Extend `formatCurrency` in `invoiceTotals.mjs` |
| Authentication                | Add `src/pages/` + React Router          |
| Invoice history               | New Zustand slice + `src/pages/History`  |
| Dark mode                     | Swap CSS vars in `global.css`            |
| Unit tests                    | Add `.test.mjs` files under `test/`       |

---

## Tech Stack

- **React 18** — UI
- **Vite** — Build tool (instant HMR)
- **Zustand** — State management (devtools in browser)
- **jsPDF + html2canvas** — PDF generation
- **CSS Modules** — Scoped styles, no class collisions
- **IBM Plex Mono** — Industrial monospace typography
- **react-hot-toast** — Toast notifications

---

## Production Build

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or any static host
```
