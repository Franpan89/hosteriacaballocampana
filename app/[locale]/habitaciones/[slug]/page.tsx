import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { Users, ArrowLeft, Wifi, Tv, Bath } from 'lucide-react'
import BookingForm from '@/components/booking/BookingForm'
import type { Room } from '@/lib/types'

const BASE = 'https://hosteriacaballocampana.odoo.com'

const FALLBACK_ROOMS: Room[] = [
  { id: '1', slug: 'doble', name_es: 'Habitación Doble', name_en: 'Double Room', description_es: '2 camas matrimoniales, perfecta para parejas o viajeros. Cuenta con TV, WiFi de alta velocidad y baño privado.', description_en: 'Perfect for couples with 2 queen beds, TV, high-speed WiFi, and private bathroom.', capacity: 2, price_per_night: 0, is_active: true, created_at: '', images: [
    `${BASE}/web/image/478-79e4f5b4/habitacion%20matrimonial%2010.webp`,
    `${BASE}/web/image/479-aee63b5a/habitacion%20matrimonial%2011.webp`,
    `${BASE}/web/image/480-d1e4a2b3/habitacion%20matrimonial%2012.webp`,
    `${BASE}/web/image/481-c3f5b1d2/habitacion%20matrimonial%2013.webp`,
  ], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '2', slug: 'triple', name_es: 'Habitación Triple', name_en: 'Triple Room', description_es: '2 camas matrimoniales y 1 individual. Ideal para grupos de 3 personas.', description_en: '2 queens and 1 single bed. Ideal for groups of 3.', capacity: 3, price_per_night: 0, is_active: true, created_at: '', images: [
    `${BASE}/web/image/475-5c3d40da/habitacion%20triple%207.webp`,
    `${BASE}/web/image/476-4b2e1c9a/habitacion%20triple%208.webp`,
    `${BASE}/web/image/474-3a1d0b8f/habitacion%20triple%206.webp`,
    `${BASE}/web/image/473-2b3c4d5e/habitacion%20triple%205.webp`,
  ], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '3', slug: 'familiar', name_es: 'Habitación Familiar', name_en: 'Family Room', description_es: 'Amplia habitación con 2 matrimoniales y 2 individuales para familias de hasta 5 personas.', description_en: 'Spacious room with 2 queens and 2 singles for up to 5 guests.', capacity: 5, price_per_night: 0, is_active: true, created_at: '', images: [
    `${BASE}/web/image/503-9f4a417a/hab%20triple%202.webp`,
    `${BASE}/web/image/504-8e3b306b/hab%20triple%203.webp`,
    `${BASE}/web/image/502-ae5c528c/hab%20triple%201.webp`,
    `${BASE}/web/image/505-7d2a195d/hab%20familiar%204.webp`,
  ], amenities: ['WiFi', 'TV', 'Baño Privado'] },
  { id: '4', slug: 'cabana', name_es: 'Cabaña', name_en: 'Cabin', description_es: 'Cabaña de 2 plantas con sala de estar, múltiples habitaciones. Perfecta para grupos y familias grandes de hasta 6 personas.', description_en: '2-story cabin with lounge, multiple rooms. Perfect for large families up to 6 guests.', capacity: 6, price_per_night: 0, is_active: true, created_at: '', images: [
    `${BASE}/web/image/477-0540b2d9/caba%C3%B1a%20segunda%20planta%201%20%281%29.webp`,
    `${BASE}/web/image/484-1f6c3e8b/caba%C3%B1a%20planta%20baja%201.webp`,
    `${BASE}/web/image/485-2g7d4f9c/caba%C3%B1a%20sala%201.webp`,
    `${BASE}/web/image/486-3h8e5g0d/caba%C3%B1a%20exterior%201.webp`,
  ], amenities: ['WiFi', 'TV', 'Baño Privado', 'Sala de Estar'] },
]

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  'WiFi': <Wifi size={16} />, 'TV': <Tv size={16} />, 'Baño Privado': <Bath size={16} />,
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  let room: Room | null = null
  let rooms: Room[] = FALLBACK_ROOMS
  try {
    const supabase = await createClient()
    const { data } = await supabase.from('rooms').select('*').eq('slug', slug).single()
    room = data ?? FALLBACK_ROOMS.find((r) => r.slug === slug) ?? null
    const { data: allRooms } = await supabase.from('rooms').select('id,slug,name_es,name_en,capacity,price_per_night,amenities').eq('is_active', true)
    rooms = allRooms && allRooms.length > 0 ? allRooms : FALLBACK_ROOMS
  } catch {
    room = FALLBACK_ROOMS.find((r) => r.slug === slug) ?? null
  }

  if (!room) notFound()

  const img = room.images?.[0] || 'https://placehold.co/1400x800/FAF7F2/B8956A?text=Habitación'

  return (
    <>
      {/* Hero — tall, title + price overlaid bottom-left */}
      <div style={{ position: 'relative', height: '75vh', minHeight: '520px', overflow: 'hidden' }}>
        <img
          src={img}
          alt={room.name_es}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* gradient: dark left half + dark bottom */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 55%, transparent 100%), linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 45%)',
        }} />

        {/* Back button */}
        <div style={{ position: 'absolute', top: '68px', left: '32px' }}>
          <Link
            href="/habitaciones"
            className="btn"
            style={{
              backdropFilter: 'blur(8px)',
              backgroundColor: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white',
              boxShadow: 'none',
            }}
          >
            <ArrowLeft size={15} /> Volver
          </Link>
        </div>

        {/* Title + meta — bottom left */}
        <div style={{ position: 'absolute', bottom: '48px', left: '40px', maxWidth: '50%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              backgroundColor: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.28)',
              backdropFilter: 'blur(6px)', borderRadius: '9999px',
              color: 'white', fontSize: '13px', fontWeight: 500, padding: '4px 10px',
            }}>
              <Users size={12} /> Hasta {room.capacity} personas
            </span>
            {room.price_per_night > 0 && (
              <span style={{
                fontFamily: 'var(--font-heading)', fontSize: '28px', fontWeight: 600,
                color: 'var(--brand)', textShadow: '0 1px 6px rgba(0,0,0,0.4)',
              }}>
                ${room.price_per_night}
                <span style={{ fontSize: '14px', fontWeight: 400, color: 'rgba(255,255,255,0.8)', marginLeft: '3px' }}>/noche</span>
              </span>
            )}
          </div>
          <h1 style={{ color: 'white', margin: 0, textShadow: '0 2px 16px rgba(0,0,0,0.5)', lineHeight: 1.05 }}>
            {room.name_es}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.88)', marginTop: '14px', fontSize: '15px', lineHeight: '1.55', textShadow: '0 1px 6px rgba(0,0,0,0.35)', maxWidth: '460px' }}>
            {room.description_es}
          </p>
        </div>
      </div>

      {/* Content grid — booking card overlaps hero from midpoint */}
      <div className="container" style={{ position: 'relative' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) 380px',
          gap: '32px',
          alignItems: 'start',
          marginTop: '-220px',
        }}>
          {/* Left — spacer then amenities + gallery */}
          <div style={{ paddingTop: '240px' }}>
            <h3 style={{ fontSize: '17px', marginBottom: '14px', color: 'var(--color-heading)' }}>Comodidades</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '48px' }}>
              {(room.amenities || []).map((a) => (
                <div key={a} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  padding: '10px 16px',
                  backgroundColor: 'var(--brand-softer)',
                  borderRadius: 'var(--radius-default)',
                  border: '1px solid var(--border-brand-subtle)',
                  color: 'var(--fg-brand-strong)',
                  fontSize: '14px', fontWeight: 500,
                }}>
                  {AMENITY_ICONS[a] ?? null} {a}
                </div>
              ))}
            </div>

            {/* Gallery — always shown, 3-column grid */}
            <div style={{ marginTop: '8px' }}>
              <h3 style={{ fontSize: '17px', marginBottom: '14px' }}>Galería</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {(room.images?.slice(1, 4) ?? []).map((src, i) => (
                  <div key={i} style={{ borderRadius: 'var(--radius-default)', overflow: 'hidden', aspectRatio: '4/3', backgroundColor: 'var(--neutral-secondary-soft)' }}>
                    <img
                      src={src}
                      alt={`${room!.name_es} — foto ${i + 2}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                ))}
                {/* Fill empty slots if fewer than 3 extra images */}
                {Array.from({ length: Math.max(0, 3 - ((room.images?.length ?? 1) - 1)) }).map((_, i) => (
                  <div key={`empty-${i}`} style={{
                    borderRadius: 'var(--radius-default)', aspectRatio: '4/3',
                    backgroundColor: 'var(--brand-softer)',
                    border: '1.5px dashed var(--border-brand-subtle)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: '11px', color: 'var(--fg-brand)', fontWeight: 500, textAlign: 'center', padding: '8px' }}>Próximamente</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking card — overlaps hero */}
          <div
            className="card"
            style={{
              padding: '24px',
              position: 'sticky',
              top: '80px',
              boxShadow: 'var(--shadow-xl)',
              zIndex: 10,
            }}
          >
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', margin: 0 }}>Reservar esta habitación</h3>
            </div>
            <BookingForm compact rooms={rooms as any} preselectedRoomId={room.id} />
          </div>
        </div>
      </div>

      {/* Bottom padding */}
      <div style={{ height: '80px' }} />
    </>
  )
}
