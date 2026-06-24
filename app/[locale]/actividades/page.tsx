import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = { title: 'Actividades' }

const BASE = 'https://hosteriacaballocampana.odoo.com'

export default function ActividadesPage() {
  const activities = [
    {
      emoji: '🐴',
      title: 'Cabalgatas',
      subtitle: 'Aventura sobre el lomo',
      desc: 'Recorre senderos naturales a caballo acompañado de guías expertos. Disponible para todos los niveles, desde principiantes hasta jinetes experimentados. Los caballos son mansos y bien cuidados.',
      details: ['Duración: 1 – 3 horas', 'Para todas las edades', 'Guía incluido', 'Equipo de seguridad'],
      img: `${BASE}/web/image/1489-ea5e05c1/IMG_3296.webp`,
    },
    {
      emoji: '🌿',
      title: 'Senderismo en el Bosque',
      subtitle: 'Naturaleza y biodiversidad',
      desc: 'Explora los senderos naturales del bosque y descubre la rica biodiversidad de la zona. Nuestros guías te llevarán a puntos panorámicos únicos y te mostrarán la flora y fauna local.',
      details: ['Rutas de 2 – 5 km', 'Nivel fácil a moderado', 'Guía naturalista', 'Vista panorámica'],
      img: `${BASE}/web/image/360-bcda756c/IMG_20240322_130552_391.jpg`,
    },
    {
      emoji: '🧺',
      title: 'Picnic Familiar',
      subtitle: 'Descanso en la naturaleza',
      desc: 'Disfruta de áreas verdes preparadas para el descanso familiar. Con vistas espectaculares y aire puro, el picnic en Caballo Campana es una experiencia memorable para toda la familia.',
      details: ['Mesas y área verde', 'Vista a la naturaleza', 'Disponible todo el año', 'Pet-friendly'],
      img: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80`,
    },
  ]

  return (
    <>
      {/* Hero */}
      <div style={{ backgroundColor: 'var(--brand-softer)', borderBottom: '1px solid var(--border-brand-subtle)', padding: '64px 0' }}>
        <div className="container">
          <h1 style={{ marginBottom: '16px' }}>Actividades al Aire Libre</h1>
          <p className="lead">Aventura y naturaleza para toda la familia en Hacienda Caballo Campana.</p>
        </div>
      </div>

      {/* Activities */}
      <div className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {activities.map((act, i) => (
              <div key={act.title} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
                <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>{act.emoji}</div>
                  <h2 style={{ marginBottom: '4px' }}>{act.title}</h2>
                  <p style={{ color: 'var(--fg-brand)', fontWeight: 500, fontSize: '15px', marginBottom: '20px' }}>{act.subtitle}</p>
                  <p style={{ fontSize: '16px', lineHeight: '1.7', marginBottom: '24px' }}>{act.desc}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {act.details.map((d) => (
                      <li key={d} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--fg-brand-strong)', fontWeight: 500 }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand)', flexShrink: 0 }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a href="https://wa.me/5939626266226?text=Quiero%20información%20sobre%20actividades" target="_blank" rel="noopener noreferrer" className="btn btn-brand">
                    Consultar disponibilidad <ArrowRight size={16} />
                  </a>
                </div>
                <div style={{ order: i % 2 === 0 ? 1 : 0 }}>
                  <div style={{ borderRadius: 'var(--radius-base)', overflow: 'hidden', aspectRatio: '4/3', boxShadow: 'var(--shadow-lg)' }}>
                    <img src={act.img} alt={act.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
