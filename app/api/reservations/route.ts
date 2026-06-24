import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reservations')
    .select('*, room:rooms(name_es, name_en, slug)')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const {
    room_id, guest_name, guest_email, guest_phone,
    check_in, check_out, adults, children, notes,
  } = body

  if (!room_id || !guest_name || !guest_email || !check_in || !check_out) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const supabase = await createClient()

  // Double-check availability
  const { data: conflicts } = await supabase
    .from('reservations')
    .select('id')
    .eq('room_id', room_id)
    .in('status', ['pending', 'confirmed'])
    .or(`and(check_in.lt.${check_out},check_out.gt.${check_in})`)

  if (conflicts && conflicts.length > 0) {
    return NextResponse.json({ error: 'Room not available for selected dates' }, { status: 409 })
  }

  // Get price for total
  const { data: room } = await supabase
    .from('rooms')
    .select('price_per_night')
    .eq('id', room_id)
    .single()

  const nights = Math.ceil(
    (new Date(check_out).getTime() - new Date(check_in).getTime()) / 86400000
  )
  const total_amount = room?.price_per_night ? room.price_per_night * nights : null

  const { data, error } = await supabase
    .from('reservations')
    .insert({
      room_id, guest_name, guest_email,
      guest_phone: guest_phone || null,
      check_in, check_out,
      adults: Number(adults),
      children: Number(children),
      notes: notes || null,
      total_amount,
      status: 'pending',
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { id, status } = body

  if (!id || !status) return NextResponse.json({ error: 'Missing id or status' }, { status: 400 })

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reservations')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
