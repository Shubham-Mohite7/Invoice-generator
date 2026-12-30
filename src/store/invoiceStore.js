/**
 * invoiceStore.js
 * ──────────────────────────────────────────
 * Central state for the entire invoice app.
 * Built with Zustand for minimal boilerplate
 * and easy future migration to Redux / server state.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { computeInvoiceTotals, generateInvoiceNumber } from '@/utils/invoiceHelpers'

const today = new Date().toISOString().split('T')[0]

const DEFAULT_SELLER = {
  name: '',
  address: '',
  gstin: '',
  pan: '',
  email: '',
  phone: '',
  website: '',
  bankName: '',
  accountNo: '',
  ifsc: '',
  branch: '',
}

const DEFAULT_BUYER = {
  name: '',
  address: '',
  gstin: '',
  state: '',
}

const DEFAULT_META = {
  invoiceNo: generateInvoiceNumber(),
  invoiceDate: today,
  dueDate: '',
  placeOfSupply: '',
  notes: '',
}

const newLineItem = (id) => ({
  id,
  description: '',
  hsn: '',
  qty: 1,
  unitPrice: 0,
  discountPct: 0,
  gstRate: 18,
  uom: 'Nos',
})

export const useInvoiceStore = create(
  devtools(
    (set, get) => ({
      // ── State ──────────────────────────────
      seller: { ...DEFAULT_SELLER },
      buyer:  { ...DEFAULT_BUYER },
      meta:   { ...DEFAULT_META },
      items:  [newLineItem(1)],
      logoUrl: null,
      nextItemId: 2,

      // ── Seller Actions ─────────────────────
      updateSeller: (field, value) =>
        set(s => ({ seller: { ...s.seller, [field]: value } }), false, 'updateSeller'),

      // ── Buyer Actions ──────────────────────
      updateBuyer: (field, value) =>
        set(s => ({ buyer: { ...s.buyer, [field]: value } }), false, 'updateBuyer'),

      // ── Meta Actions ───────────────────────
      updateMeta: (field, value) =>
        set(s => ({ meta: { ...s.meta, [field]: value } }), false, 'updateMeta'),

      // ── Item Actions ───────────────────────
      addItem: () =>
        set(s => ({
          items: [...s.items, newLineItem(s.nextItemId)],
          nextItemId: s.nextItemId + 1,
        }), false, 'addItem'),

      removeItem: (id) =>
        set(s => ({
          items: s.items.length > 1 ? s.items.filter(i => i.id !== id) : s.items,
        }), false, 'removeItem'),

      updateItem: (id, field, value) =>
        set(s => ({
          items: s.items.map(i => i.id === id ? { ...i, [field]: value } : i),
        }), false, 'updateItem'),

      reorderItems: (items) => set({ items }, false, 'reorderItems'),

      // ── Logo Actions ───────────────────────
      setLogo: (url) => set({ logoUrl: url }, false, 'setLogo'),
      removeLogo: () => set({ logoUrl: null }, false, 'removeLogo'),

      // ── Reset ──────────────────────────────
      resetInvoice: () =>
        set({
          seller: { ...DEFAULT_SELLER },
          buyer:  { ...DEFAULT_BUYER },
          meta:   { ...DEFAULT_META, invoiceNo: generateInvoiceNumber() },
          items:  [newLineItem(1)],
          logoUrl: null,
          nextItemId: 2,
        }, false, 'resetInvoice'),

      // ── Computed (derived, not stored) ─────
      getComputedTotals: () => computeInvoiceTotals(get().items),
    }),
    { name: 'InvoiceStore' }
  )
)
