import { Phone, Mail, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Contacto' }

export default function ContactoPage() {
  return (
    <>
      <div style={{ backgroundColor: 'var(--brand-softer)', borderBottom: '1px solid var(--border-brand-subtle)', padding: '64px 0' }}>
        <div className="container">
          <h1 style={{ marginBottom: '16px' }}>Contacto</h1>
          <p className="lead">Estamos listos para ayudarte a planificar tu visita.</p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {[
              { icon: <Phone size={24} />, title: 'Teléfono', content: '+593 96 2626 626', href: 'tel:+5939626266226' },
              { icon: <MessageCircle size={24} />, title: 'WhatsApp', content: '+593 96 2626 626', href: 'https://wa.me/5939626266226' },
              { icon: <Mail size={24} />, title: 'Correo', content: 'info@caballocampana.com', href: 'mailto:info@caballocampana.com' },
            ].map((c) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="card card-interactive"
                style={{ padding: '32px', textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '12px' }}
              >
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--brand-softer)', border: '1px solid var(--border-brand-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-brand)' }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-heading)', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ color: 'var(--fg-brand-strong)', fontWeight: 500 }}>{c.content}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Map */}
          <div style={{ marginTop: '48px', borderRadius: 'var(--radius-base)', overflow: 'hidden', border: '1px solid var(--border-default)', aspectRatio: '21/9' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63747.7!2d-78.8!3d-0.23!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zHacienda+Caballo+Campana!5e0!3m2!1ses!2sec!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Hacienda Caballo Campana"
            />
          </div>

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
            <h3>Síguenos</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="https://www.facebook.com/caballocampana" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> Facebook
              </a>
              <a href="https://www.instagram.com/caballocampana" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ gap: '8px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
