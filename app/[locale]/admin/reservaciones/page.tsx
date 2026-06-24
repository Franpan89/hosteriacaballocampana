'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, Loader } from 'lucide-react'
import type { Reservation } from '@/lib/types'

export default function AdminReservaciones() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>('all')

  async function fetchReservations() {
    const res = await fetch('/api/reservations')
    const data = await res.json()
    setReservations(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  useEffect(() => { fetchReservations() }, [])

  async function updateStatus(id: string, status: string) {
    setUpdating(id)
    await fetch('/api/reservations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    await fetchReservations()
    setUpdating(null)
  }

  const filtered = filter === 'all' ? reservations : reservations.filter((r) => r.status === filter)

  const STATUS_LABELS: Record<string, string> = {
    pending: 'Pendiente', confirmed: 'Confirmada', cancelled: 'Cancelada', completed: 'Completada',
  }
  const STATUS_CLASS: Record<string, string> = {
    pending: 'badge-warning', confirmed: 'badge-success', cancelled: 'badge-danger', completed: 'badge-brand',
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 style={{ fontSize: '28px', margin: 0 }}>Reservaciones</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'pending', 'confirmed', 'cancelled', 'completed'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`btn ${filter === s ? 'btn-brand' : 'btn-secondary'}`}
              style={{ fontSize: '13px', padding: '6px 14px' }}
            >
              {s === 'all' ? 'Todas' : STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px', color: 'var(--color-body)' }}>
          <Loader size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto' }} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: '60px', textAlign: 'center' }}>
          <p style={{ margin: 0 }}>No hay reservaciones {filter !== 'all' ? STATUS_LABELS[filter]?.toLowerCase() + 's' : ''}.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Huésped</th>
                <th>Habitación</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Huéspedes</th>
                <th>Monto</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: 'var(--color-heading)' }}>{r.guest_name}</div>
                    <div style={{ fontSize: '12px' }}>{r.guest_email}</div>
                    {r.guest_phone && <div style={{ fontSize: '12px', color: 'var(--fg-brand)' }}>{r.guest_phone}</div>}
                  </td>
                  <td>{(r as any).room?.name_es ?? r.room_id.slice(0, 8)}</td>
                  <td>{new Date(r.check_in).toLocaleDateString('es-EC')}</td>
                  <td>{new Date(r.check_out).toLocaleDateString('es-EC')}</td>
                  <td>{r.adults}A {r.children > 0 ? `+ ${r.children}N` : ''}</td>
                  <td style={{ fontWeight: 500 }}>{r.total_amount ? `$${r.total_amount}` : '—'}</td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[r.status] ?? 'badge-brand'}`}>
                      {STATUS_LABELS[r.status] ?? r.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {r.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(r.id, 'confirmed')}
                            disabled={updating === r.id}
                            className="btn btn-secondary"
                            style={{ padding: '4px 10px', fontSize: '12px', gap: '4px' }}
                            title="Confirmar"
                          >
                            {updating === r.id ? <Loader size={12} style={{ animation: 'spin 1s linear infinite' }} /> : <CheckCircle size={12} />}
                            Confirmar
                          </button>
                          <button
                            onClick={() => updateStatus(r.id, 'cancelled')}
                            disabled={updating === r.id}
                            className="btn"
                            style={{ padding: '4px 10px', fontSize: '12px', gap: '4px', backgroundColor: 'var(--danger-soft)', color: 'var(--fg-danger-strong)', border: '1px solid var(--border-danger-subtle)', boxShadow: 'none' }}
                            title="Cancelar"
                          >
                            <XCircle size={12} />
                            Cancelar
                          </button>
                        </>
                      )}
                      {r.status === 'confirmed' && (
                        <>
                          <button
                            onClick={() => updateStatus(r.id, 'completed')}
                            disabled={updating === r.id}
                            className="btn btn-secondary"
                            style={{ padding: '4px 10px', fontSize: '12px' }}
                          >
                            Completar
                          </button>
                          <button
                            onClick={() => updateStatus(r.id, 'cancelled')}
                            disabled={updating === r.id}
                            className="btn"
                            style={{ padding: '4px 10px', fontSize: '12px', backgroundColor: 'var(--danger-soft)', color: 'var(--fg-danger-strong)', border: '1px solid var(--border-danger-subtle)', boxShadow: 'none' }}
                          >
                            Cancelar
                          </button>
                        </>
                      )}
                      {r.notes && (
                        <span title={r.notes} style={{ cursor: 'help', fontSize: '12px', color: 'var(--color-body-subtle)' }}>📝</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
