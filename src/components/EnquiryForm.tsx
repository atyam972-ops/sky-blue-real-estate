import { useState, type FormEvent } from 'react'

import { SITE } from '../content'
import { L, useLang } from '../i18n'
import { cx } from '../lib/cx'
import { formatDate, todayIso } from '../lib/format'
import { useStore } from '../lib/store'
import { waLink, openWhatsApp } from '../lib/whatsapp'
import { makeReference, validateEnquiry, type EnquiryKind, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Textarea } from './Field'

export const VIEWING_TIMES = ['10:00', '12:00', '14:00', '16:00', '18:00']

/** A row of radio chips for picking a time. */
export function TimeChips({ value, onChange, label, error, times = VIEWING_TIMES }: { value: string; onChange: (t: string) => void; label: string; error?: string; times?: string[] }) {
  const { t } = useLang()
  return (
    <fieldset>
      <legend className="label mb-1.5 text-ink-2">{t(label)}</legend>
      <div className="flex flex-wrap gap-2">
        {times.map((time) => (
          <label key={time} className="relative">
            <input type="radio" name="time" value={time} checked={value === time} onChange={() => onChange(time)} className="peer sr-only" />
            <span className="inline-flex h-10 min-w-16 cursor-pointer items-center justify-center border border-line-strong px-3 text-sm font-medium tabular transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
              {time}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-danger">{t(error)}</p>}
    </fieldset>
  )
}

const KIND_LABEL: Record<EnquiryKind, string> = {
  viewing: 'Viewing request',
  question: 'Question about',
  interest: 'Enquiry about',
  contact: 'General enquiry',
  agent: 'Message for',
}

type Props = {
  kind: EnquiryKind
  subject: string
  to: string
  listingId?: string
  developmentId?: string
  agentId?: string
  unitId?: string
  submitLabel: string
  defaultMessage?: string
  messageLabel?: string
  onDone?: (reference: string) => void
  className?: string
}

export function EnquiryForm({
  kind,
  subject,
  to,
  listingId,
  developmentId,
  agentId,
  unitId,
  submitLabel,
  defaultMessage = '',
  messageLabel = 'Message',
  onDone,
  className,
}: Props) {
  const { addEnquiry } = useStore()
  const { t, lang } = useLang()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: defaultMessage, date: todayIso(2), time: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'done'>('idle')
  const [reference, setReference] = useState('')
  const [sentText, setSentText] = useState('')
  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const viewing = kind === 'viewing'
  const messageRequired = kind === 'question' || kind === 'contact' || kind === 'agent'
  const ar = lang === 'ar'
  const toName = t(to)
  const subjectName = t(subject)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const payload = { kind, ...form, listingId, developmentId, agentId, unitId, ...(viewing ? {} : { date: undefined, time: undefined }) }
    const local = validateEnquiry(payload).errors
    if (Object.keys(local).length) {
      setErrors(local)
      const first = Object.keys(local)[0]
      requestAnimationFrame(() => (document.querySelector(`[data-field="${first}"] input, [data-field="${first}"] textarea`) as HTMLElement | null)?.focus())
      return
    }
    const lines = ar
      ? [
          `مرحبًا ${SITE.name}،`,
          `${t(KIND_LABEL[kind])}: ${subjectName}`,
          viewing ? `اليوم المفضل: ${formatDate(form.date, 'ar')} الساعة ${form.time}` : '',
          `الاسم: ${form.name}`,
          form.phone ? `الهاتف: ${form.phone}` : '',
          `البريد الإلكتروني: ${form.email}`,
          form.message ? `الرسالة: ${form.message}` : '',
        ]
      : [
          `Hello Sky Blue Real Estate,`,
          `${KIND_LABEL[kind]}: ${subject}`,
          viewing ? `Preferred day: ${formatDate(form.date)} at ${form.time}` : '',
          `Name: ${form.name}`,
          form.phone ? `Phone: ${form.phone}` : '',
          `Email: ${form.email}`,
          form.message ? `Message: ${form.message}` : '',
        ]
    const text = lines.filter(Boolean).join('\n')
    openWhatsApp(text)
    const ref = makeReference('SB')
    setReference(ref)
    setSentText(text)
    addEnquiry({ reference: ref, kind, subject: subjectName, to: toName, createdAt: new Date().toISOString(), when: viewing ? `${formatDate(form.date, lang)}, ${form.time}` : undefined })
    setStatus('done')
    onDone?.(ref)
  }

  if (status === 'done') {
    return (
      <div className={cx('space-y-4', className)}>
        <FormMessage tone="success">
          <p className="font-medium">{t(viewing ? 'Viewing request ready' : 'Message ready')}</p>
          <p className="mt-1">
            {ar
              ? `فتحنا واتساب في تبويب جديد برسالتك إلى ${toName}${viewing ? ` (${formatDate(form.date, 'ar')} الساعة ${form.time})` : ''}. اضغط إرسال في المحادثة لإتمام الطلب. رقمك المرجعي ${reference}.`
              : `We opened WhatsApp in a new tab with your details for ${toName}${viewing ? ` (${formatDate(form.date)} at ${form.time})` : ''}. Press send in the chat to complete it. Your reference is ${reference}.`}
          </p>
        </FormMessage>
        <div className="flex flex-wrap gap-3">
          <a href={waLink(sentText)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            {t('Open WhatsApp again')}
          </a>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setStatus('idle')
              setForm((f) => ({ ...f, message: defaultMessage, time: '' }))
            }}
          >
            {t('Send another')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className={cx('space-y-4', className)}>
      {viewing && (
        <div className="grid gap-4">
          <div data-field="date">
            <Field label="Day" error={errors.date}>
              {(p) => <Input type="date" min={todayIso()} value={form.date} onChange={(e) => set('date')(e.target.value)} {...p} />}
            </Field>
          </div>
          <div data-field="time">
            <TimeChips label="Time" value={form.time} onChange={set('time')} error={errors.time} />
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div data-field="name">
          <Field label="Name" error={errors.name}>
            {(p) => <Input autoComplete="name" value={form.name} onChange={(e) => set('name')(e.target.value)} {...p} />}
          </Field>
        </div>
        <div data-field="email">
          <Field label="Email" error={errors.email}>
            {(p) => <Input type="email" autoComplete="email" value={form.email} onChange={(e) => set('email')(e.target.value)} {...p} />}
          </Field>
        </div>
      </div>
      <div data-field="phone">
        <Field label="Phone" optional error={errors.phone}>
          {(p) => <Input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone')(e.target.value)} {...p} />}
        </Field>
      </div>
      <div data-field="message">
        <Field label={messageLabel} optional={!messageRequired} error={errors.message}>
          {(p) => <Textarea rows={4} value={form.message} onChange={(e) => set('message')(e.target.value)} {...p} />}
        </Field>
      </div>
      <Button type="submit" size="lg" className="w-full">
        {t(submitLabel)}
      </Button>
      <p className="text-xs text-muted">
        {L(lang, `Your message opens in WhatsApp, addressed to ${toName} on ${SITE.phone}.`, `تُفتح رسالتك في واتساب، موجهة إلى ${toName} على ${SITE.phone}.`)}
      </p>
    </form>
  )
}
