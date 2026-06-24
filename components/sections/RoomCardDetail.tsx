'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Users, ArrowRight, Wifi, Tv, Bath } from 'lucide-react'
import type { Room } from '@/lib/types'

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  'WiFi': <Wifi size={13} />,
  'TV': <Tv size={13} />,
  'Baño Privado': <Bath size={13} />,
}

export default function RoomCardDetail({ room }: { room: Room }) {
  const t = useTranslations('rooms')
  const img = room.images?.[0] || 'https://placehold.co/600x450/FAF7F2/B8956A?text=Habitación'

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
        <img
          src={img}
          alt={room.name_es}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 400ms' }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)' }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x450/FAF7F2/B8956A?text=Habitación' }}
        />
      </div>
      <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <h2 style={{ fontSize: '22px', margin: 0 }}>{room.name_es}</h2>
          <span className="badge badge-brand">
            <Users size={11} /> {t('capacity', { count: room.capacity })}
          </span>
        </div>

        <p style={{ fontSize: '15px', lineHeight: '1.6', marginBottom: '16px', flex: 1 }}>
          {room.description_es}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
          {(room.amenities || []).map((a) => (
            <span key={a} className="badge" style={{ borderColor: 'var(--border-default)', backgroundColor: 'var(--neutral-secondary-soft)', gap: '4px' }}>
              {AMENITY_ICONS[a] ?? null}
              {a}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-default)', paddingTop: '20px' }}>
          {room.price_per_night > 0 ? (
            <div>
              <span style={{ fontSize: '26px', fontWeight: 600, color: 'var(--fg-brand-strong)', fontFamily: 'var(--font-heading)' }}>
                ${room.price_per_night}
              </span>
              <span style={{ fontSize: '13px', color: 'var(--color-body)', marginLeft: '4px' }}>{t('per_night')}</span>
            </div>
          ) : <div />}
          <Link
            href={{ pathname: '/habitaciones/[slug]', params: { slug: room.slug } }}
            className="btn btn-brand"
          >
            {t('book_now')} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
