import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  pathnames: {
    '/': '/',
    '/habitaciones': { es: '/habitaciones', en: '/rooms' },
    '/habitaciones/[slug]': { es: '/habitaciones/[slug]', en: '/rooms/[slug]' },
    '/restaurante': { es: '/restaurante', en: '/restaurant' },
    '/eventos': { es: '/eventos', en: '/events' },
    '/actividades': { es: '/actividades', en: '/activities' },
    '/reservas': { es: '/reservas', en: '/booking' },
    '/contacto': { es: '/contacto', en: '/contact' },
    '/admin': '/admin',
    '/admin/reservaciones': '/admin/reservaciones',
    '/admin/habitaciones': '/admin/habitaciones',
    '/admin/login': '/admin/login',
  }
})
