/**
 * Form/SellerForm.jsx
 * ─────────────────────────────────────────
 * Your company / seller details section.
 */
import { useInvoiceStore } from '@/store/invoiceStore'
import { SectionHeader, Field, Input, Textarea, Button, Select } from '@/components/UI'
import { LogoUpload } from './LogoUpload'
import styles from './Form.module.css'

export function SellerForm() {
  const { seller, updateSeller, setLogo } = useInvoiceStore()
  const upd = (field) => (e) => updateSeller(field, e.target.value)

  // Pre-defined company data
  const companyPresets = [
    {
      name: 'MOHITE ENTERPRISES',
      address: 'Shop no. 04 & 05, Near Shravani Ice cream, Viva Institute of tech road,\nKumbharpada, Shirgaon, Virar (East) - 401 303',
      gstin: '27AWMPM2013K1ZG',
      pan: 'AWMPM2013K',
      phone: '+91 9890592580',
      email: 'mohitesantosh598@gmail.com',
      website: '',
      bankName: 'Axis Bank',
      accountNo: '925020001060447',
      ifsc: 'UTIB0002770',
      branch: 'Virar (East) Branch - 401305'
    }
  ]

  const handleCompanyPreset = (preset) => {
    updateSeller('name', preset.name)
    updateSeller('address', preset.address)
    updateSeller('gstin', preset.gstin)
    updateSeller('pan', preset.pan)
    updateSeller('phone', preset.phone)
    updateSeller('email', preset.email)
    updateSeller('website', preset.website)
    updateSeller('bankName', preset.bankName)
    updateSeller('accountNo', preset.accountNo)
    updateSeller('ifsc', preset.ifsc)
    updateSeller('branch', preset.branch)
  }

  return (
    <section aria-label="Your Company Details">
      <SectionHeader>Company Logo</SectionHeader>
      <LogoUpload />

      <SectionHeader 
      action={
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#666' }}>Quick Fill:</span>
          <Select
            options={[
              { value: "", label: "Select Company..." },
              ...companyPresets.map(preset => ({
                value: preset.name,
                label: preset.name
              }))
            ]}
            value=""
            onChange={(e) => {
              if (e.target.value) {
                const preset = companyPresets.find(p => p.name === e.target.value)
                if (preset) handleCompanyPreset(preset)
              }
            }}
            style={{ fontSize: '12px', padding: '4px 8px', minWidth: '180px' }}
          />
        </div>
      }
    >
      Your Company Details
    </SectionHeader>
      <div className={styles.grid}>
        <Field label="Company / Firm Name *" full>
          <Input
            value={seller.name}
            onChange={upd('name')}
            placeholder="Acme Technologies Pvt. Ltd."
          />
        </Field>

        <Field label="Registered Address *" full>
          <Textarea
            value={seller.address}
            onChange={upd('address')}
            placeholder="123 MG Road, Andheri East, Mumbai, Maharashtra - 400069"
            rows={2}
          />
        </Field>

        <Field label="GSTIN *">
          <Input
            value={seller.gstin}
            onChange={upd('gstin')}
            placeholder="27AABCU9603R1ZM"
            maxLength={15}
            style={{ textTransform: 'uppercase' }}
          />
        </Field>

        <Field label="PAN">
          <Input
            value={seller.pan}
            onChange={upd('pan')}
            placeholder="AABCU9603R"
            maxLength={10}
            style={{ textTransform: 'uppercase' }}
          />
        </Field>

        <Field label="Email">
          <Input
            type="email"
            value={seller.email}
            onChange={upd('email')}
            placeholder="accounts@acme.com"
          />
        </Field>

        <Field label="Phone">
          <Input
            value={seller.phone}
            onChange={upd('phone')}
            placeholder="+91 98765 43210"
          />
        </Field>

        <Field label="Website" full>
          <Input
            value={seller.website}
            onChange={upd('website')}
            placeholder="www.acme.com"
          />
        </Field>
      </div>

      <SectionHeader>Bank Details</SectionHeader>
      <div className={styles.grid}>
        <Field label="Bank Name">
          <Input value={seller.bankName} onChange={upd('bankName')} placeholder="HDFC Bank" />
        </Field>
        <Field label="Account Number">
          <Input value={seller.accountNo} onChange={upd('accountNo')} placeholder="1234567890" />
        </Field>
        <Field label="IFSC Code">
          <Input value={seller.ifsc} onChange={upd('ifsc')} placeholder="HDFC0001234" style={{ textTransform: 'uppercase' }} />
        </Field>
        <Field label="Branch">
          <Input value={seller.branch} onChange={upd('branch')} placeholder="Andheri West" />
        </Field>
      </div>
    </section>
  )
}
