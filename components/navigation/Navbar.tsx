'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { useState } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useRouter } from '@/i18n/navigation'

const IMAGE_BASE = 'https://hosteriacaballocampana.odoo.com'

export default function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const links: { href: '/' | '/habitaciones' | '/restaurante' | '/eventos' | '/actividades' | '/contacto'; label: string }[] = [
    { href: '/', label: t('home') },
    { href: '/habitaciones', label: t('rooms') },
    { href: '/restaurante', label: t('restaurant') },
    { href: '/eventos', label: t('events') },
    { href: '/actividades', label: t('activities') },
    { href: '/contacto', label: t('contact') },
  ]

  function switchLocale() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    router.replace(pathname as any, { locale: locale === 'es' ? 'en' : 'es' })
  }

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'var(--neutral-primary)',
      borderBottom: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', paddingBottom: '16px' }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={`${IMAGE_BASE}/web/image/website/1/logo/Hacienda%20Caballo%20Campana`}
            alt="Hacienda Caballo Campana"
            style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
            onError={(e) => {
              const img = e.currentTarget
              img.style.display = 'none'
              const parent = img.parentElement
              if (parent) {
                parent.innerHTML = `<span style="font-family:var(--font-heading);font-size:18px;font-weight:600;color:var(--color-heading)">Hacienda Caballo Campana</span>`
              }
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden-mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--color-body)',
                padding: '8px 12px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                transition: 'background-color 150ms, color 150ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--neutral-secondary-medium)'
                e.currentTarget.style.color = 'var(--color-heading)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = 'var(--color-body)'
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={switchLocale}
            className="btn btn-ghost"
            style={{ padding: '8px 12px', fontSize: '13px', gap: '4px' }}
            aria-label="Switch language"
          >
            <Globe size={14} />
            {locale === 'es' ? 'EN' : 'ES'}
          </button>

          <Link href="/reservas" className="btn btn-brand hidden-mobile">
            {t('booking')}
          </Link>

          {/* Mobile toggle */}
          <button
            className="btn btn-ghost show-mobile"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            style={{ padding: '8px' }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          borderTop: '1px solid var(--border-default)',
          backgroundColor: 'var(--neutral-primary)',
          padding: '16px 32px 24px',
        }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  fontSize: '15px',
                  fontWeight: 500,
                  color: 'var(--color-body)',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-default)',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservas"
              onClick={() => setOpen(false)}
              className="btn btn-brand"
              style={{ marginTop: '12px', justifyContent: 'center' }}
            >
              {t('booking')}
            </Link>
          </nav>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </header>
  )
}
