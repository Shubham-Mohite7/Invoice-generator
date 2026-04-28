/**
 * Form/MetaForm.jsx
 * ─────────────────────────────────────────
 * Invoice metadata: number, dates, place of supply, notes.
 */
import { useInvoiceStore } from '@/store/invoiceStore'
import { SectionHeader, Field, Input, Textarea } from '@/components/UI'
import styles from './Form.module.css'

export function MetaForm() {
  const { meta, updateMeta } = useInvoiceStore()
  const upd = (field) => (e) => updateMeta(field, e.target.value)

  return (
    <section aria-label="Invoice Details">
      <SectionHeader>Invoice Details</SectionHeader>
      <div className={styles.grid}>
        <Field label="Invoice No. *">
          <Input value={meta.invoiceNo} onChange={upd('invoiceNo')} placeholder="INV-2024-001" />
        </Field>

        <Field label="Invoice Date *">
          <Input type="date" value={meta.invoiceDate} onChange={upd('invoiceDate')} />
        </Field>

        <Field label="Due Date">
          <Input type="date" value={meta.dueDate} onChange={upd('dueDate')} />
        </Field>

        <Field label="Place of Supply">
          <Input value={meta.placeOfSupply} onChange={upd('placeOfSupply')} placeholder="Maharashtra (27)" />
        </Field>

        <Field label="Notes / Payment Terms" full>
          <Textarea
            value={meta.notes}
            onChange={upd('notes')}
            placeholder="Payment due within 30 days. Goods once sold will not be returned."
            rows={2}
          />
        </Field>
      </div>
    </section>
  )
}
