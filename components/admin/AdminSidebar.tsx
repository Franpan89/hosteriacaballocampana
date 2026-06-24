'use client'

import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { LayoutDashboard, CalendarCheck, Bed, Ban, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from '@/i18n/navigation'

export default function AdminSidebar() {
  const t = useTranslations('admin')
  const pathname = usePathname()
  const router = useRouter()

  const links = [
    { href: '/admin' as const, label: t('title'), icon: <LayoutDashboard size={20} /> },
    { href: '/admin/reservaciones' as const, label: t('reservations'), icon: <CalendarCheck size={20} /> },
    { href: '/admin/habitaciones' as const, label: t('rooms'), icon: <Bed size={20} /> },
  ]

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login' as any)
  }

  return (
    <aside style={{
      width: '256px',
      flexShrink: 0,
      backgroundColor: 'var(--neutral-primary-soft)',
      borderRight: '1px solid var(--border-default)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 12px',
      minHeight: '100vh',
    }}>
      {/* Logo */}
      <div style={{ padding: '8px 12px', marginBottom: '16px', borderBottom: '1px solid var(--border-default)', paddingBottom: '20px' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 600, color: 'var(--color-heading)', margin: 0, lineHeight: 1.3 }}>
          Caballo Campana
        </p>
        <p style={{ fontSize: '12px', color: 'var(--fg-brand)', margin: '4px 0 0', fontWeight: 500 }}>
          Panel Admin
        </p>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
        {links.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 12px',
                borderRadius: 'var(--radius-base)',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 500,
                color: isActive ? 'var(--fg-brand-strong)' : 'var(--color-heading)',
                backgroundColor: isActive ? 'var(--neutral-secondary-strong, #F4F4F5)' : 'transparent',
                transition: 'background-color 150ms',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--neutral-secondary-medium)'
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <span style={{ color: isActive ? 'var(--fg-brand)' : 'var(--color-body)' }}>{link.icon}</span>
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="btn btn-ghost"
        style={{ width: '100%', justifyContent: 'flex-start', gap: '12px', marginTop: 'auto' }}
      >
        <LogOut size={20} />
        {t('logout')}
      </button>
    </aside>
  )
}
