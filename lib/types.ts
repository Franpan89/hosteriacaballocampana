export type Locale = 'es' | 'en'

export type RoomStatus = 'available' | 'occupied' | 'maintenance'
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface Room {
  id: string
  slug: string
  name_es: string
  name_en: string
  description_es: string
  description_en: string
  capacity: number
  price_per_night: number
  amenities: string[]
  images: string[]
  is_active: boolean
  created_at: string
}

export interface Reservation {
  id: string
  room_id: string
  room?: Room
  guest_name: string
  guest_email: string
  guest_phone: string
  check_in: string
  check_out: string
  adults: number
  children: number
  status: ReservationStatus
  notes: string
  total_amount: number
  created_at: string
  updated_at: string
}

export interface BlockedDate {
  id: string
  room_id: string
  start_date: string
  end_date: string
  reason: string
}

export interface BookingFormData {
  room_id: string
  guest_name: string
  guest_email: string
  guest_phone: string
  check_in: string
  check_out: string
  adults: number
  children: number
  notes: string
}

export interface AvailabilityResult {
  available: boolean
  total_amount?: number
  nights?: number
}
