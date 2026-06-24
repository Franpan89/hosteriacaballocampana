'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { CheckCircle, AlertCircle, Loader } from 'lucide-react'
import type { Room, BookingFormData, AvailabilityResult } from '@/lib/types'

interface Props {
  rooms: Room[]
  preselectedRoomId?: string
  compact?: boolean
}

const EMPTY: BookingFormData = {
  room_id: '',
  guest_name: '',
  guest_email: '',
  guest_phone: '',
  check_in: '',
  check_out: '',
  adults: 1,
  children: 0,
  notes: '',
}

export default function BookingForm({ rooms, preselectedRoomId, compact }: Props) {
  const t = useTranslations('booking')
  const locale = useLocale()
  const [form, setForm] = useState<BookingFormData>({ ...EMPTY, room_id: preselectedRoomId ?? '' })
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null)
  const [checkingAvail, setCheckingAvail] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  function set(field: keyof BookingFormData, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setAvailability(null)
  }

  useEffect(() => {
    if (!form.room_id || !form.check_in || !form.check_out) return
    if (form.check_out <= form.check_in) return

    const controller = new AbortController()
    setCheckingAvail(true)

    fetch(`/api/availability?room_id=${form.room_id}&check_in=${form.check_in}&check_out=${form.check_out}`, {
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then(setAvailability)
      .catch(() => {})
      .finally(() => setCheckingAvail(false))

    return () => controller.abort()
  }, [form.room_id, form.check_in, form.check_out])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!availability?.available) return
    setStatus('submitting')

    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, locale }),
    })

    setStatus(res.ok ? 'success' : 'error')
  }

  const selectedRoom = rooms.find((r) => r.id === form.room_id)
  const nights = form.check_in && form.check_out
    ? Math.max(0, Math.ceil((new Date(form.check_out).getTime() - new Date(form.check_in).getTime()) / 86400000))
    : 0

  if (status === 'success') {
    return (
      <div className="alert alert-success" style={{ padding: '40px', textAlign: 'center', borderRadius: 'var(--radius-base)' }}>
        <CheckCircle size={48} style={{ margin: '0 auto 16px', color: 'var(--fg-success-strong)' }} />
        <h2 style={{ marginBottom: '12px', fontSize: '24px' }}>{t('success_title')}</h2>
        <p style={{ margin: 0, maxWidth: '100%' }}>
          {t('success_message', { email: form.guest_email })}
        </p>
      </div>
    )
  }

  const gap = compact ? '14px' : '24px'

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gap }}>

        {/* Room selector */}
        <div>
          <label className="input-label">{t('room')}</label>
          <select
            className="input"
            style={{ borderRadius: 'var(--radius-default)' }}
            value={form.room_id}
            onChange={(e) => set('room_id', e.target.value)}
            required
          >
            <option value="">{t('select_room')}</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {locale === 'es' ? room.name_es : room.name_en} — hasta {room.capacity} personas
                {room.price_per_night > 0 ? ` · $${room.price_per_night}/noche` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Dates */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label className="input-label">{t('check_in')}</label>
            <input
              type="date"
              className="input"
              style={{ borderRadius: 'var(--radius-default)' }}
              value={form.check_in}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => set('check_in', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="input-label">{t('check_out')}</label>
            <input
              type="date"
              className="input"
              style={{ borderRadius: 'var(--radius-default)' }}
              value={form.check_out}
              min={form.check_in || new Date().toISOString().split('T')[0]}
              onChange={(e) => set('check_out', e.target.value)}
              required
            />
          </div>
        </div>

        {/* Availability feedback */}
        {form.room_id && form.check_in && form.check_out && (
          <div>
            {checkingAvail && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-body)', fontSize: '14px' }}>
                <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} />
                {t('availability_check')}
              </div>
            )}
            {!checkingAvail && availability && (
              <div className={availability.available ? 'alert alert-success' : 'alert alert-danger'} style={{ padding: '12px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                  {availability.available ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                  {availability.available ? (
                    <span>
                      {t('nights', { count: nights })}
                      {availability.total_amount ? ` · ${t('total')}: $${availability.total_amount}` : ''}
                    </span>
                  ) : t('not_available')}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Guests */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label className="input-label">{t('adults')}</label>
            <input
              type="number"
              className="input"
              style={{ borderRadius: 'var(--radius-default)' }}
              value={form.adults}
              min={1}
              max={selectedRoom?.capacity ?? 10}
              onChange={(e) => set('adults', Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="input-label">{t('children')}</label>
            <input
              type="number"
              className="input"
              style={{ borderRadius: 'var(--radius-default)' }}
              value={form.children}
              min={0}
              max={Math.max(0, (selectedRoom?.capacity ?? 10) - form.adults)}
              onChange={(e) => set('children', Number(e.target.value))}
            />
          </div>
        </div>

        {/* Guest info */}
        <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: compact ? '14px' : '24px' }}>
          <p style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-body-subtle)', marginBottom: compact ? '12px' : '20px' }}>Información del huésped</p>
          <div style={{ display: 'grid', gap: compact ? '10px' : '16px' }}>
            <div>
              <label className="input-label">{t('guest_name')}</label>
              <input
                type="text"
                className="input"
                value={form.guest_name}
                onChange={(e) => set('guest_name', e.target.value)}
                required
                autoComplete="name"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="input-label">{t('guest_email')}</label>
                <input
                  type="email"
                  className="input"
                  value={form.guest_email}
                  onChange={(e) => set('guest_email', e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div>
                <label className="input-label">{t('guest_phone')}</label>
                <input
                  type="tel"
                  className="input"
                  value={form.guest_phone}
                  onChange={(e) => set('guest_phone', e.target.value)}
                  autoComplete="tel"
                />
              </div>
            </div>
            <div>
              <label className="input-label">{t('notes')}</label>
              <textarea
                className="input"
                style={{ borderRadius: '16px', minHeight: compact ? '64px' : '96px', resize: 'vertical' }}
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder={t('notes_placeholder')}
              />
            </div>
          </div>
        </div>

        {/* Error */}
        {status === 'error' && (
          <div className="alert alert-danger" style={{ fontSize: '14px' }}>
            <AlertCircle size={14} style={{ display: 'inline', marginRight: '6px' }} />
            {t('error_message')}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-brand btn-xl"
          disabled={status === 'submitting' || checkingAvail || availability?.available === false}
          style={{ justifyContent: 'center', opacity: (status === 'submitting' || availability?.available === false) ? 0.6 : 1 }}
        >
          {status === 'submitting' ? (
            <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> {t('submitting')}</>
          ) : t('submit')}
        </button>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  )
}
