import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ArrowRight, Star, Users, Calendar, Utensils, TreePine, Bed } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import RoomCard from '@/components/sections/RoomCard'
import type { Room } from '@/lib/types'

const BASE = 'https://hosteriacaballocampana.odoo.com'

const HERO_IMAGES = [
  `${BASE}/web/image/626-29f23afe/IMG_20240504_192238_911.jpg`,
  `${BASE}/web/image/416-2777ba51/KRI_4762.jpg`,
  `${BASE}/web/image/445-943aee2e/_DSC4368.jpg`,
]

const ACTIVITIES = [
  {
    icon: '🐴',
    img: `${BASE}/web/image/1489-ea5e05c1/IMG_3296.webp`,
    titleKey: 'horseback' as const,
    descKey: 'horseback_desc' as const,
  },
  {
    icon: '🌿',
    img: `${BASE}/web/image/360-bcda756c/IMG_20240322_130552_391.jpg`,
    titleKey: 'hiking' as const,
    descKey: 'hiking_desc' as const,
  },
  {
    icon: '🧺',
    img: `/en/unsplash/1RWOsCxqe0k/494/picnic.jpg`,
    titleKey: 'picnic' as const,
    descKey: 'picnic_desc' as const,
  },
]

export default async function HomePage() {
  let rooms: Room[] = []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('rooms')
      .select('*')
      .eq('is_active', true)
      .order('capacity')
      .limit(4)
    rooms = data ?? []
  } catch {
    // Supabase not configured yet — use fallback data
  }

  return <HomeContent rooms={rooms} />
}

function HomeContent({ rooms }: { rooms: Room[] }) {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <RoomsSection rooms={rooms} />
      <ActivitiesSection />
      <RestaurantTeaser />
      <EventsTeaser />
      <CTASection />
    </>
  )
}

function HeroSection() {
  const t = useTranslations('home')

  return (
    <section style={{
      position: 'relative',
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Background image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${HERO_IMAGES[1]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(105deg, rgba(9,9,11,0.75) 0%, rgba(9,9,11,0.45) 50%, rgba(9,9,11,0.2) 100%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '600px' }}>
          <span className="badge badge-brand" style={{ marginBottom: '24px', fontSize: '13px', padding: '4px 12px' }}>
            <Star size={12} />
            {t('hero_badge')}
          </span>
          <h1 style={{
            color: 'white',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600,
            marginBottom: '20px',
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}>
            {t('hero_title')}
          </h1>
          <p className="lead" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '40px', maxWidth: '520px' }}>
            {t('hero_subtitle')}
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/habitaciones" className="btn btn-brand btn-xl">
              {t('hero_cta_primary')}
              <ArrowRight size={16} />
            </Link>
            <Link href="/reservas" className="btn btn-xl" style={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white',
            }}>
              {t('hero_cta_secondary')}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite' }}>
        <div style={{ width: '24px', height: '40px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.4)', display: 'flex', justifyContent: 'center', paddingTop: '6px' }}>
          <div style={{ width: '4px', height: '8px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.6)', animation: 'scrollDot 2s infinite' }} />
        </div>
      </div>
      <style>{`
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-6px)} }
        @keyframes scrollDot { 0%{opacity:1;transform:translateY(0)} 100%{opacity:0;transform:translateY(10px)} }
      `}</style>
    </section>
  )
}

function StatsSection() {
  const t = useTranslations('home')
  const stats = [
    { value: '30+', label: t('stats_years'), icon: <Star size={20} /> },
    { value: '20+', label: t('stats_rooms'), icon: <Bed size={20} /> },
    { value: '3,000', label: t('stats_capacity'), icon: <Users size={20} /> },
    { value: '5', label: t('stats_halls'), icon: <Calendar size={20} /> },
  ]
  return (
    <section style={{ backgroundColor: 'var(--brand-softer)', borderBottom: '1px solid var(--border-brand-subtle)', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px' }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: 'var(--fg-brand)' }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 600, color: 'var(--color-heading)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '13px', color: 'var(--color-body)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RoomsSection({ rooms }: { rooms: Room[] }) {
  const t = useTranslations('home')
  const tr = useTranslations('rooms')

  const fallbackRooms = [
    { id: '1', slug: 'doble', name_es: 'Habitación Doble', name_en: 'Double Room', capacity: 2, price_per_night: 0, images: [`${BASE}/web/image/478-79e4f5b4/habitacion%20matrimonial%2010.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
    { id: '2', slug: 'triple', name_es: 'Habitación Triple', name_en: 'Triple Room', capacity: 3, price_per_night: 0, images: [`${BASE}/web/image/475-5c3d40da/habitacion%20triple%207.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
    { id: '3', slug: 'familiar', name_es: 'Habitación Familiar', name_en: 'Family Room', capacity: 5, price_per_night: 0, images: [`${BASE}/web/image/503-9f4a417a/hab%20triple%202.webp`], amenities: ['WiFi', 'TV', 'Baño Privado'] },
    { id: '4', slug: 'cabana', name_es: 'Cabaña', name_en: 'Cabin', capacity: 6, price_per_night: 0, images: [`${BASE}/web/image/477-0540b2d9/caba%C3%B1a%20segunda%20planta%201%20%281%29.webp`], amenities: ['WiFi', 'TV', 'Baño Privado', 'Sala'] },
  ]

  const displayRooms = rooms.length > 0 ? rooms : fallbackRooms

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <span className="badge badge-brand" style={{ marginBottom: '16px' }}><Bed size={12} />{tr('title')}</span>
          <h2>{t('rooms_title')}</h2>
          <p className="lead" style={{ marginTop: '16px' }}>{t('rooms_subtitle')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {displayRooms.map((room: any) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        <div style={{ marginTop: '48px', textAlign: 'center' }}>
          <Link href="/habitaciones" className="btn btn-secondary btn-lg">
            {tr('view_details')} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// RoomCard is a Client Component — see components/sections/RoomCard.tsx

function ActivitiesSection() {
  const t = useTranslations('home')
  const ta = useTranslations('activities')

  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <span className="badge badge-brand" style={{ marginBottom: '16px' }}><TreePine size={12} />{ta('title')}</span>
          <h2>{t('activities_title')}</h2>
          <p className="lead" style={{ marginTop: '16px' }}>{t('activities_subtitle')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {ACTIVITIES.map((act) => (
            <div key={act.titleKey} className="card">
              <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                <img
                  src={act.img}
                  alt={ta(act.titleKey)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{act.icon}</div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{ta(act.titleKey)}</h3>
                <p style={{ fontSize: '14px', margin: 0 }}>{ta(act.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function RestaurantTeaser() {
  const t = useTranslations('home')
  const tr = useTranslations('restaurant')

  return (
    <section className="section" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '56px', alignItems: 'center' }}>
          <div>
            <span className="badge badge-brand" style={{ marginBottom: '16px' }}><Utensils size={12} />{tr('title')}</span>
            <h2>{t('restaurant_title')}</h2>
            <p className="lead" style={{ marginTop: '16px', marginBottom: '32px' }}>{t('restaurant_subtitle')}</p>
            <Link href="/restaurante" className="btn btn-brand btn-lg">
              {tr('menu_cta')} <ArrowRight size={16} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              `${BASE}/web/image/605-8b7ddbfa/DSC04177.jpg`,
              `${BASE}/web/image/622-aaf8f25d/DSC03742.jpg`,
              `${BASE}/web/image/website/1/logo/Hacienda%20Caballo%20Campana`,
              `${BASE}/web/image/480-352b741f/DSC00835.webp`,
            ].map((src, i) => (
              <div key={i} style={{ borderRadius: i === 0 ? '32px 8px 8px 8px' : i === 3 ? '8px 8px 32px 8px' : '8px', overflow: 'hidden', aspectRatio: '1' }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EventsTeaser() {
  const t = useTranslations('home')
  const te = useTranslations('events')

  const halls = [
    { name: 'Corporativo', capacity: '30 – 200', img: `${BASE}/web/image/1460-cde3365b/foto%20eventos%20display%202.webp` },
    { name: 'Social', capacity: '50 – 500', img: `${BASE}/web/image/1461-5a733d1a/FERIADO%20%2B18%20%2828%29.webp` },
    { name: 'Masivo', capacity: '500 – 3,000', img: `${BASE}/web/image/1462-cfc0c1a5/DSC09955.webp` },
  ]

  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '56px' }}>
          <div>
            <span className="badge badge-brand" style={{ marginBottom: '16px' }}><Calendar size={12} />{te('title')}</span>
            <h2>{t('events_title')}</h2>
            <p className="lead" style={{ marginTop: '16px' }}>{t('events_subtitle')}</p>
          </div>
          <Link href="/eventos" className="btn btn-secondary">
            {te('quote_cta')} <ArrowRight size={16} />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
          {halls.map((hall) => (
            <div key={hall.name} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ aspectRatio: '16/9' }}>
                <img src={hall.img} alt={hall.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{hall.name}</h3>
                <p style={{ fontSize: '14px', margin: 0, color: 'var(--fg-brand-strong)', fontWeight: 500 }}>
                  {te('capacity_label')}: {hall.capacity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  const t = useTranslations('home')

  return (
    <section style={{
      position: 'relative',
      padding: '112px 0',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${BASE}/web/image/422-1c338f57/DSC09993.jpg)`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(9,9,11,0.8) 0%, rgba(184,149,106,0.4) 100%)' }} />
      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h2 style={{ color: 'white', marginBottom: '16px' }}>¿Listo para tu próxima experiencia?</h2>
        <p className="lead" style={{ color: 'rgba(255,255,255,0.85)', margin: '0 auto 40px', textAlign: 'center' }}>
          Reserva ahora y vive la experiencia Caballo Campana.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/reservas" className="btn btn-brand btn-xl">
            Reservar Ahora <ArrowRight size={16} />
          </Link>
          <a
            href="https://wa.me/5939626266226"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-xl"
            style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
