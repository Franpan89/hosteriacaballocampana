import { useTranslations } from 'next-intl'
import { createClient } from '@/lib/supabase/server'
import BookingForm from '@/components/booking/BookingForm'
import type { Room } from '@/lib/types'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Reservas' }

export default async function ReservasPage() {
  let rooms: Room[] = []
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('rooms')
      .select('*')
      .eq('is_active', true)
      .order('capacity')
    rooms = data ?? []
  } catch { /* Supabase not configured */ }

  return <ReservasContent rooms={rooms} />
}

function ReservasContent({ rooms }: { rooms: Room[] }) {
  const t = useTranslations('booking')

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ marginBottom: '48px' }}>
          <h1>{t('title')}</h1>
          <p className="lead" style={{ marginTop: '16px' }}>{t('subtitle')}</p>
        </div>
        <BookingForm rooms={rooms} />
      </div>
    </div>
  )
}
