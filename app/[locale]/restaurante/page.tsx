import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Restaurante' }

const BASE = 'https://hosteriacaballocampana.odoo.com'

const GALLERY = [
  `${BASE}/web/image/605-8b7ddbfa/DSC04177.jpg`,
  `${BASE}/web/image/622-aaf8f25d/DSC03742.jpg`,
  `${BASE}/web/image/website/1/logo/Hacienda%20Caballo%20Campana`,
  `${BASE}/web/image/480-352b741f/DSC00835.webp`,
  `${BASE}/web/image/626-29f23afe/IMG_20240504_192238_911.jpg`,
  `${BASE}/web/image/445-943aee2e/_DSC4368.jpg`,
]

const MENU_SECTIONS = [
  {
    title: 'Desayunos',
    items: [
      { name: 'Desayuno Americano', desc: 'Huevos al gusto, tocino, tostadas, jugo y café', price: null },
      { name: 'Desayuno Continental', desc: 'Frutas, pan artesanal, mermelada y bebida caliente', price: null },
      { name: 'Desayuno Típico', desc: 'Bolón, café de la región, queso y maduros', price: null },
    ],
  },
  {
    title: 'Platos Principales',
    items: [
      { name: 'Trucha a la Plancha', desc: 'Trucha fresca del río con vegetales de temporada', price: null },
      { name: 'Seco de Pollo', desc: 'Receta tradicional ecuatoriana con arroz y aguacate', price: null },
      { name: 'Lomo Saltado', desc: 'Lomo fino con papas fritas y arroz blanco', price: null },
      { name: 'Bandeja de Mariscos', desc: 'Variedad de mariscos frescos al ajillo', price: null },
    ],
  },
  {
    title: 'Bebidas',
    items: [
      { name: 'Jugos Naturales', desc: 'Maracuyá, guanábana, naranjilla, tomate de árbol', price: null },
      { name: 'Café de la Región', desc: 'Café orgánico de producción local', price: null },
      { name: 'Cócteles de la Casa', desc: 'Preparaciones especiales con frutas tropicales', price: null },
    ],
  },
]

export default function RestaurantePage() {
  return (
    <>
      {/* Hero */}
      <div style={{ position: 'relative', height: '60vh', overflow: 'hidden' }}>
        <img
          src={`${BASE}/web/image/605-8b7ddbfa/DSC04177.jpg`}
          alt="Restaurante Caballo Campana"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(9,9,11,0.7) 0%, rgba(9,9,11,0.2) 60%)' }} />
        <div style={{ position: 'absolute', bottom: '48px', left: 0, right: 0 }}>
          <div className="container">
            <h1 style={{ color: 'white', marginBottom: '8px' }}>Restaurante</h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '20px', margin: 0 }}>
              Cocina típica e internacional en plena naturaleza
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '56px', alignItems: 'start' }}>
            {/* Menu items */}
            <div>
              <h2 style={{ marginBottom: '40px' }}>Nuestra Carta</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {MENU_SECTIONS.map((section) => (
                  <div key={section.title}>
                    <h3 style={{ fontSize: '20px', marginBottom: '20px', paddingBottom: '12px', borderBottom: '2px solid var(--brand-medium)' }}>
                      {section.title}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {section.items.map((item) => (
                        <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '16px', backgroundColor: 'var(--neutral-secondary-soft)', borderRadius: 'var(--radius-default)', border: '1px solid var(--border-default)' }}>
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '4px' }}>{item.name}</div>
                            <div style={{ fontSize: '14px', color: 'var(--color-body)' }}>{item.desc}</div>
                          </div>
                          {item.price && (
                            <div style={{ fontWeight: 600, color: 'var(--fg-brand-strong)', whiteSpace: 'nowrap', fontFamily: 'var(--font-heading)', fontSize: '18px' }}>
                              ${item.price}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="alert alert-brand" style={{ marginTop: '32px' }}>
                <strong>Nota:</strong> El menú puede variar según la temporada. Para eventos y grupos, consultamos disponibilidad especial.
              </div>
            </div>

            {/* Info sidebar */}
            <div style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '20px' }}>Horarios</h3>
                {[
                  { label: 'Desayuno', hours: '7:00 – 10:30' },
                  { label: 'Almuerzo', hours: '12:00 – 15:00' },
                  { label: 'Cena', hours: '18:30 – 22:00' },
                ].map((h) => (
                  <div key={h.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-default)' }}>
                    <span style={{ fontWeight: 500 }}>{h.label}</span>
                    <span style={{ color: 'var(--fg-brand-strong)', fontWeight: 500 }}>{h.hours}</span>
                  </div>
                ))}
              </div>

              <div className="card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Reservas de mesa</h3>
                <p style={{ fontSize: '14px', marginBottom: '16px' }}>Para grupos o eventos privados, contáctanos con anticipación.</p>
                <a href="https://wa.me/5939626266226?text=Quiero%20reservar%20una%20mesa" target="_blank" rel="noopener noreferrer" className="btn btn-brand" style={{ width: '100%', justifyContent: 'center' }}>
                  Reservar Mesa
                </a>
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div style={{ marginTop: '80px' }}>
            <h2 style={{ marginBottom: '32px' }}>Galería</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {GALLERY.map((src, i) => (
                <div key={i} style={{ borderRadius: 'var(--radius-default)', overflow: 'hidden', aspectRatio: '4/3' }}>
                  <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
