import { useTranslations } from 'next-intl'
import { createClient } from '@/lib/supabase/server'
import RoomCardDetail from '@/components/sections/RoomCardDetail'
import type { Room } from '@/lib/types'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Habitaciones' }

const BASE = 'https://hosteriacaballocampana.odoo.com'

const FALLBACK_ROOMS = [
  { id: '1', slug: 'doble', name_es: 'Habitación Doble', name_en: 'Double Room', description_es: '2 camas matrimoniales, perfecta para parejas o viajeros.', description_en: 'Ideal for couples with 2 queen beds.', capacity: 2, price_per_night: 0, is_active: true, created_at: '', images: [`${BASE}/web/image/478-79e4f5b4/habitacion%20matrimonial%2010.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '2', slug: 'triple', name_es: 'Habitación Triple', name_en: 'Triple Room', description_es: '2 camas matrimoniales y 1 individual para grupos de 3.', description_en: '2 queens and 1 single for groups of 3.', capacity: 3, price_per_night: 0, is_active: true, created_at: '', images: [`${BASE}/web/image/475-5c3d40da/habitacion%20triple%207.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '3', slug: 'familiar', name_es: 'Habitación Familiar', name_en: 'Family Room', description_es: 'Amplia habitación para familias de hasta 5 personas.', description_en: 'Spacious room for up to 5 guests.', capacity: 5, price_per_night: 0, is_active: true, created_at: '', images: [`${BASE}/web/image/503-9f4a417a/hab%20triple%202.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '4', slug: 'cabana', name_es: 'Cabaña', name_en: 'Cabin', description_es: 'Cabaña de 2 plantas con sala de estar para grupos y familias grandes.', description_en: '2-story cabin with lounge, perfect for large families.', capacity: 6, price_per_night: 0, is_active: true, created_at: '', images: [`${BASE}/web/image/477-0540b2d9/caba%C3%B1a%20segunda%20planta%201%20%281%29.webp`], amenities: ['WiFi', 'TV', 'Baño Privado', 'Sala de Estar'] },
]

export default async function HabitacionesPage() {
  let rooms: Room[] = []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('rooms').select('*').eq('is_active', true).order('capacity')
    rooms = data && data.length > 0 ? data : FALLBACK_ROOMS
  } catch {
    rooms = FALLBACK_ROOMS
  }

  return <HabitacionesContent rooms={rooms} />
}

function HabitacionesContent({ rooms }: { rooms: Room[] }) {
  const t = useTranslations('rooms')

  return (
    <>
      {/* Header */}
      <div style={{ backgroundColor: 'var(--brand-softer)', borderBottom: '1px solid var(--border-brand-subtle)', padding: '64px 0' }}>
        <div className="container">
          <h1 style={{ marginBottom: '16px' }}>{t('title')}</h1>
          <p className="lead">{t('subtitle')}</p>
        </div>
      </div>

      {/* Grid */}
      <div className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
            {rooms.map((room) => (
              <RoomCardDetail key={room.id} room={room} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

