import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Users, ArrowRight, Phone } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Eventos' }

const BASE = 'https://hosteriacaballocampana.odoo.com'

const HALLS = [
  { name: 'Salón Ejecutivo', type: 'corporate', capacity: '30 – 80', img: `${BASE}/web/image/1460-cde3365b/foto%20eventos%20display%202.webp`, desc: 'Equipado con proyector, pantalla y audio. Ideal para reuniones de directivos, capacitaciones y talleres corporativos.' },
  { name: 'Salón Social', type: 'social', capacity: '50 – 300', img: `${BASE}/web/image/1461-5a733d1a/FERIADO%20%2B18%20%2828%29.webp`, desc: 'Perfecto para bodas, quinceañeros, reuniones familiares y celebraciones. Servicio integral de planificación.' },
  { name: 'Salón Grande', type: 'social', capacity: '200 – 600', img: `${BASE}/web/image/1462-cfc0c1a5/DSC09955.webp`, desc: 'Amplio salón para eventos medianos y grandes. Pista de baile, iluminación y sonido profesional.' },
  { name: 'Auditorio', type: 'massive', capacity: '500 – 1,500', img: `${BASE}/web/image/480-352b741f/DSC00835.webp`, desc: 'Espacio multiusos para conferencias, congresos, shows y eventos masivos con toda la infraestructura necesaria.' },
  { name: 'Campo Abierto', type: 'massive', capacity: '1,000 – 3,000', img: `${BASE}/web/image/422-1c338f57/DSC09993.jpg`, desc: 'Área exterior para conciertos, ferias, festivales y eventos de gran escala en plena naturaleza.' },
]

export default function EventosPage() {
  const t = useTranslations('events')

  return (
    <>
      {/* Header */}
      <div style={{ position: 'relative', padding: '80px 0', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${BASE}/web/image/1461-5a733d1a/FERIADO%20%2B18%20%2828%29.webp)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(9,9,11,0.65)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'white', marginBottom: '16px' }}>{t('title')}</h1>
          <p className="lead" style={{ color: 'rgba(255,255,255,0.85)' }}>{t('subtitle')}</p>
        </div>
      </div>

      {/* Halls */}
      <div className="section">
        <div className="container">
          <div style={{ display: 'grid', gap: '32px' }}>
            {HALLS.map((hall, i) => (
              <div key={hall.name} className="card" style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr', gap: 0 }}>
                <div style={{ order: i % 2 === 0 ? 0 : 1, aspectRatio: '16/9', overflow: 'hidden' }}>
                  <img src={hall.img} alt={hall.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span className="badge badge-brand" style={{ marginBottom: '16px', alignSelf: 'flex-start' }}>
                    {hall.type === 'corporate' ? t('corporate') : hall.type === 'social' ? t('social') : t('massive')}
                  </span>
                  <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>{hall.name}</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px', color: 'var(--fg-brand-strong)', fontWeight: 500 }}>
                    <Users size={16} /> {t('capacity_label')}: {hall.capacity} personas
                  </div>
                  <p style={{ marginBottom: '32px' }}>{hall.desc}</p>
                  <a
                    href="https://wa.me/5939626266226?text=Hola,%20me%20interesa%20cotizar%20un%20evento"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-brand"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    {t('quote_cta')} <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="card" style={{ marginTop: '48px', padding: '48px', textAlign: 'center', backgroundColor: 'var(--brand-softer)', borderColor: 'var(--border-brand-subtle)' }}>
            <h2 style={{ marginBottom: '16px' }}>¿Tienes un evento en mente?</h2>
            <p className="lead" style={{ margin: '0 auto 32px', textAlign: 'center' }}>
              Contáctanos y te ayudamos a planificar cada detalle.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://wa.me/5939626266226" target="_blank" rel="noopener noreferrer" className="btn btn-brand btn-lg">
                WhatsApp
              </a>
              <a href="tel:+5939626266226" className="btn btn-secondary btn-lg">
                <Phone size={16} /> +593 96 2626 626
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
