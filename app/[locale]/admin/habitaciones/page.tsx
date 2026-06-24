'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Loader, Save, Plus, X } from 'lucide-react'
import type { Room } from '@/lib/types'

export default function AdminHabitaciones() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Room | null>(null)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  async function fetchRooms() {
    const supabase = createClient()
    const { data } = await supabase.from('rooms').select('*').order('capacity')
    setRooms(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchRooms() }, [])

  async function handleSave() {
    if (!editing) return
    setSaving(true)
    const supabase = createClient()
    const { error } = editing.id && !editing.id.startsWith('new')
      ? await supabase.from('rooms').update({
          name_es: editing.name_es,
          name_en: editing.name_en,
          description_es: editing.description_es,
          description_en: editing.description_en,
          capacity: editing.capacity,
          price_per_night: editing.price_per_night,
          amenities: editing.amenities,
          is_active: editing.is_active,
        }).eq('id', editing.id)
      : await supabase.from('rooms').insert({
          slug: editing.name_es.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
          name_es: editing.name_es,
          name_en: editing.name_en,
          description_es: editing.description_es,
          description_en: editing.description_en,
          capacity: editing.capacity,
          price_per_night: editing.price_per_night,
          amenities: editing.amenities,
          images: [],
          is_active: editing.is_active,
        })

    setSaving(false)
    if (error) { setMsg('Error: ' + error.message); return }
    setMsg('Guardado exitosamente')
    setEditing(null)
    fetchRooms()
    setTimeout(() => setMsg(''), 3000)
  }

  const newRoom: Room = {
    id: 'new', slug: '', name_es: '', name_en: '', description_es: '', description_en: '',
    capacity: 2, price_per_night: 0, amenities: ['WiFi', 'TV', 'Baño Privado'], images: [], is_active: true, created_at: '',
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px' }}>
      <Loader size={24} style={{ animation: 'spin 1s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', margin: 0 }}>Habitaciones</h1>
        <button className="btn btn-brand" onClick={() => setEditing(newRoom)}>
          <Plus size={16} /> Nueva Habitación
        </button>
      </div>

      {msg && <div className={`alert ${msg.startsWith('Error') ? 'alert-danger' : 'alert-success'}`} style={{ marginBottom: '20px', fontSize: '14px' }}>{msg}</div>}

      {/* Edit modal */}
      {editing && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 40, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div className="card" style={{ width: '100%', maxWidth: '640px', maxHeight: '90vh', overflow: 'auto', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '22px', margin: 0 }}>
                {editing.id === 'new' ? 'Nueva Habitación' : `Editar: ${editing.name_es}`}
              </h2>
              <button className="btn btn-ghost" style={{ padding: '6px' }} onClick={() => setEditing(null)}><X size={20} /></button>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label className="input-label">Nombre (ES)</label>
                  <input className="input" value={editing.name_es} onChange={(e) => setEditing({ ...editing, name_es: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">Name (EN)</label>
                  <input className="input" value={editing.name_en} onChange={(e) => setEditing({ ...editing, name_en: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">Descripción (ES)</label>
                <textarea className="input" style={{ borderRadius: '16px', minHeight: '80px' }} value={editing.description_es} onChange={(e) => setEditing({ ...editing, description_es: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Description (EN)</label>
                <textarea className="input" style={{ borderRadius: '16px', minHeight: '80px' }} value={editing.description_en} onChange={(e) => setEditing({ ...editing, description_en: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label className="input-label">Capacidad (personas)</label>
                  <input type="number" className="input" min={1} value={editing.capacity} onChange={(e) => setEditing({ ...editing, capacity: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="input-label">Precio por noche ($)</label>
                  <input type="number" className="input" min={0} step="0.01" value={editing.price_per_night} onChange={(e) => setEditing({ ...editing, price_per_night: Number(e.target.value) })} />
                </div>
              </div>
              <div>
                <label className="input-label">Comodidades (separadas por coma)</label>
                <input className="input" value={(editing.amenities || []).join(', ')} onChange={(e) => setEditing({ ...editing, amenities: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" id="is_active" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} style={{ width: '16px', height: '16px' }} />
                <label htmlFor="is_active" className="input-label" style={{ margin: 0 }}>Habitación activa</label>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', borderTop: '1px solid var(--border-default)', paddingTop: '20px' }}>
                <button className="btn btn-secondary" onClick={() => setEditing(null)}>Cancelar</button>
                <button className="btn btn-brand" onClick={handleSave} disabled={saving}>
                  {saving ? <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={14} />}
                  Guardar
                </button>
              </div>
            </div>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        </div>
      )}

      {/* Rooms table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Habitación</th>
              <th>Capacidad</th>
              <th>Precio/noche</th>
              <th>Comodidades</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id}>
                <td>
                  <div style={{ fontWeight: 500, color: 'var(--color-heading)' }}>{room.name_es}</div>
                  <div style={{ fontSize: '12px' }}>{room.name_en}</div>
                </td>
                <td>{room.capacity} personas</td>
                <td style={{ fontWeight: 500 }}>{room.price_per_night > 0 ? `$${room.price_per_night}` : '—'}</td>
                <td><div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>{(room.amenities || []).map((a) => <span key={a} className="badge" style={{ fontSize: '11px', borderColor: 'var(--border-default)', backgroundColor: 'var(--neutral-secondary-soft)' }}>{a}</span>)}</div></td>
                <td><span className={`badge ${room.is_active ? 'badge-success' : 'badge-danger'}`}>{room.is_active ? 'Activa' : 'Inactiva'}</span></td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '12px' }} onClick={() => setEditing(room)}>
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}
