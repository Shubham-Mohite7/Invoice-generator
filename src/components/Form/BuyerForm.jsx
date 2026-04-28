/**
 * Form/BuyerForm.jsx
 */
import { useInvoiceStore } from '@/store/invoiceStore'
import { SectionHeader, Field, Input, Textarea } from '@/components/UI'
import styles from './Form.module.css'

export function BuyerForm() {
  const { buyer, updateBuyer } = useInvoiceStore()
  const upd = (field) => (e) => updateBuyer(field, e.target.value)

  return (
    <section aria-label="Buyer Details">
      <SectionHeader>Bill To (Buyer)</SectionHeader>
      <div className={styles.grid}>
        <Field label="Buyer / Company Name *" full>
          <Input value={buyer.name} onChange={upd('name')} placeholder="XYZ Enterprises Pvt. Ltd." />
        </Field>

        <Field label="Billing Address" full>
          <Textarea
            value={buyer.address}
            onChange={upd('address')}
            placeholder="456 Connaught Place, New Delhi - 110001"
            rows={2}
          />
        </Field>

        <Field label="GSTIN">
          <Input
            value={buyer.gstin}
            onChange={upd('gstin')}
            placeholder="07CCCCS1234C1Z1"
            maxLength={15}
            style={{ textTransform: 'uppercase' }}
          />
        </Field>

        <Field label="State">
          <Input value={buyer.state} onChange={upd('state')} placeholder="Maharashtra (27)" />
        </Field>
      </div>
    </section>
  )
}
