import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin Dashboard' }

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [pending, confirmed, cancelled, completed] = await Promise.all([
    supabase.from('reservations').select('id', { count: 'exact' }).eq('status', 'pending'),
    supabase.from('reservations').select('id', { count: 'exact' }).eq('status', 'confirmed'),
    supabase.from('reservations').select('id', { count: 'exact' }).eq('status', 'cancelled'),
    supabase.from('reservations').select('id', { count: 'exact' }).eq('status', 'completed'),
  ])

  const { data: recent } = await supabase
    .from('reservations')
    .select('*, room:rooms(name_es)')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    { label: 'Pendientes', value: pending.count ?? 0, color: 'var(--warning)', bg: 'var(--warning-soft)' },
    { label: 'Confirmadas', value: confirmed.count ?? 0, color: 'var(--success)', bg: 'var(--success-soft)' },
    { label: 'Canceladas', value: cancelled.count ?? 0, color: 'var(--danger)', bg: 'var(--danger-soft)' },
    { label: 'Completadas', value: completed.count ?? 0, color: 'var(--fg-brand)', bg: 'var(--brand-softer)' },
  ]

  const total = (pending.count ?? 0) + (confirmed.count ?? 0) + (cancelled.count ?? 0) + (completed.count ?? 0)

  return (
    <div>
      <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Panel de Administración</h1>
      <p style={{ marginBottom: '40px' }}>Hacienda Caballo Campana — vista general</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ fontSize: '36px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: 'var(--color-heading)' }}>{total}</div>
          <div style={{ fontSize: '14px', color: 'var(--color-body)', marginTop: '4px' }}>Total Reservaciones</div>
        </div>
        {stats.map((s) => (
          <div key={s.label} className="card" style={{ padding: '24px', borderLeft: `4px solid ${s.color}` }}>
            <div style={{ fontSize: '36px', fontWeight: 600, fontFamily: 'var(--font-heading)', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '14px', color: 'var(--color-body)', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent reservations */}
      <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Reservaciones Recientes</h2>
      {recent && recent.length > 0 ? (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Huésped</th>
                <th>Habitación</th>
                <th>Fechas</th>
                <th>Estado</th>
                <th>Monto</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r: any) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: 'var(--color-heading)' }}>{r.guest_name}</div>
                    <div style={{ fontSize: '12px' }}>{r.guest_email}</div>
                  </td>
                  <td>{r.room?.name_es ?? '—'}</td>
                  <td style={{ fontSize: '13px' }}>
                    {new Date(r.check_in).toLocaleDateString('es-EC')} →{' '}
                    {new Date(r.check_out).toLocaleDateString('es-EC')}
                  </td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>{r.total_amount ? `$${r.total_amount}` : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ margin: 0, color: 'var(--color-body)' }}>No hay reservaciones todavía.</p>
        </div>
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: 'badge-warning',
    confirmed: 'badge-success',
    cancelled: 'badge-danger',
    completed: 'badge-brand',
  }
  const labels: Record<string, string> = {
    pending: 'Pendiente',
    confirmed: 'Confirmada',
    cancelled: 'Cancelada',
    completed: 'Completada',
  }
  return <span className={`badge ${map[status] ?? 'badge-brand'}`}>{labels[status] ?? status}</span>
}
