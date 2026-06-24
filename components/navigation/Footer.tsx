'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const t = useTranslations('nav')
  const tc = useTranslations('contact')

  const links = [
    { href: '/' as const, label: t('home') },
    { href: '/habitaciones' as const, label: t('rooms') },
    { href: '/restaurante' as const, label: t('restaurant') },
    { href: '/eventos' as const, label: t('events') },
    { href: '/actividades' as const, label: t('activities') },
    { href: '/reservas' as const, label: t('booking') },
  ]

  return (
    <footer style={{
      backgroundColor: 'var(--dark)',
      color: 'white',
      paddingTop: '64px',
      paddingBottom: '32px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '48px', marginBottom: '48px' }}>
          {/* Brand */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--brand)', marginBottom: '12px', fontWeight: 600 }}>
              Hacienda Caballo Campana
            </h3>
            <p style={{ fontSize: '14px', color: '#A1A1AA', lineHeight: '1.6', maxWidth: '280px' }}>
              Excelencia en hospedaje, gastronomía y eventos desde 1995.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'white', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '16px' }}>
              Páginas
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ fontSize: '14px', color: '#A1A1AA', textDecoration: 'none', transition: 'color 150ms' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#A1A1AA'}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'white', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '16px' }}>
              {tc('title')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:+5939626266226" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#A1A1AA', textDecoration: 'none' }}>
                <Phone size={14} style={{ flexShrink: 0 }} />
                +593 96 2626 626
              </a>
              <a href="mailto:info@caballocampana.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#A1A1AA', textDecoration: 'none' }}>
                <Mail size={14} style={{ flexShrink: 0 }} />
                info@caballocampana.com
              </a>
              <a
                href="https://maps.app.goo.gl/caballocampana"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#A1A1AA', textDecoration: 'none' }}
              >
                <MapPin size={14} style={{ flexShrink: 0 }} />
                Ecuador
              </a>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <a href="https://www.facebook.com/caballocampana" target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#27272A', color: '#A1A1AA' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.instagram.com/caballocampana" target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#27272A', color: '#A1A1AA' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #27272A', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ fontSize: '13px', color: '#71717A', margin: 0 }}>
            © {new Date().getFullYear()} Hacienda Caballo Campana. Todos los derechos reservados.
          </p>
          <Link href="/admin" style={{ fontSize: '12px', color: '#52525B', textDecoration: 'none' }}>
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
