'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Users } from 'lucide-react'

const BASE = 'https://hosteriacaballocampana.odoo.com'

export default function RoomCard({ room }: { room: any }) {
  const tr = useTranslations('rooms')
  const img = room.images?.[0] || `${BASE}/web/image/478-79e4f5b4/habitacion%20matrimonial%2010.webp`

  return (
    <Link href={{ pathname: '/habitaciones/[slug]', params: { slug: room.slug } }} style={{ textDecoration: 'none' }}>
      <div className="card card-interactive" style={{ height: '100%' }}>
        <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
          <img
            src={img}
            alt={room.name_es}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 300ms' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x450/FAF7F2/B8956A?text=Caballo+Campana' }}
          />
        </div>
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>{room.name_es}</h3>
            <span className="badge badge-brand">
              <Users size={10} />
              {tr('capacity', { count: room.capacity })}
            </span>
          </div>
          {room.price_per_night > 0 && (
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{ fontSize: '22px', fontWeight: 600, color: 'var(--fg-brand-strong)' }}>
                ${room.price_per_night}
              </span>
              <span style={{ fontSize: '13px', color: 'var(--color-body)' }}>{tr('per_night')}</span>
            </div>
          )}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
            {(room.amenities || []).slice(0, 3).map((a: string) => (
              <span key={a} className="badge" style={{ borderRadius: 'var(--radius-sm)', borderColor: 'var(--border-default)', fontSize: '11px', backgroundColor: 'var(--neutral-secondary-soft)' }}>{a}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
