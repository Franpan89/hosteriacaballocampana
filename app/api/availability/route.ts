import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const room_id = searchParams.get('room_id')
  const check_in = searchParams.get('check_in')
  const check_out = searchParams.get('check_out')

  if (!room_id || !check_in || !check_out) {
    return NextResponse.json({ available: false }, { status: 400 })
  }

  if (check_out <= check_in) {
    return NextResponse.json({ available: false }, { status: 400 })
  }

  const supabase = await createClient()

  // Check for conflicting reservations
  const { data: conflicts } = await supabase
    .from('reservations')
    .select('id')
    .eq('room_id', room_id)
    .in('status', ['pending', 'confirmed'])
    .or(`and(check_in.lt.${check_out},check_out.gt.${check_in})`)

  if (conflicts && conflicts.length > 0) {
    return NextResponse.json({ available: false })
  }

  // Check blocked dates
  const { data: blocked } = await supabase
    .from('blocked_dates')
    .select('id')
    .eq('room_id', room_id)
    .or(`and(start_date.lt.${check_out},end_date.gt.${check_in})`)

  if (blocked && blocked.length > 0) {
    return NextResponse.json({ available: false })
  }

  // Get room price for total calculation
  const { data: room } = await supabase
    .from('rooms')
    .select('price_per_night')
    .eq('id', room_id)
    .single()

  const nights = Math.ceil(
    (new Date(check_out).getTime() - new Date(check_in).getTime()) / 86400000
  )
  const total_amount = room?.price_per_night ? room.price_per_night * nights : null

  return NextResponse.json({ available: true, nights, total_amount })
}
