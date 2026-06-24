-- ============================================
-- Hacienda Caballo Campana — Initial Schema
-- ============================================

-- Rooms
CREATE TABLE IF NOT EXISTS rooms (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug             TEXT UNIQUE NOT NULL,
  name_es          TEXT NOT NULL,
  name_en          TEXT NOT NULL,
  description_es   TEXT DEFAULT '',
  description_en   TEXT DEFAULT '',
  capacity         INTEGER NOT NULL CHECK (capacity > 0),
  price_per_night  DECIMAL(10,2) NOT NULL DEFAULT 0,
  amenities        JSONB DEFAULT '[]',
  images           JSONB DEFAULT '[]',
  is_active        BOOLEAN DEFAULT true,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- Reservations
CREATE TABLE IF NOT EXISTS reservations (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id      UUID REFERENCES rooms(id) ON DELETE SET NULL,
  guest_name   TEXT NOT NULL,
  guest_email  TEXT NOT NULL,
  guest_phone  TEXT,
  check_in     DATE NOT NULL,
  check_out    DATE NOT NULL,
  adults       INTEGER NOT NULL DEFAULT 1 CHECK (adults > 0),
  children     INTEGER NOT NULL DEFAULT 0 CHECK (children >= 0),
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes        TEXT,
  total_amount DECIMAL(10,2),
  created_at   TIMESTAMPTZ DEFAULT now(),
  updated_at   TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT check_dates CHECK (check_out > check_in)
);

-- Blocked dates (maintenance, owner use, etc.)
CREATE TABLE IF NOT EXISTS blocked_dates (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id    UUID REFERENCES rooms(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date   DATE NOT NULL,
  reason     TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT check_blocked_dates CHECK (end_date > start_date)
);

-- ── RLS Policies ─────────────────────────────────────────

ALTER TABLE rooms        ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;

-- Rooms: public read, authenticated write
CREATE POLICY "Public can read active rooms"
  ON rooms FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage rooms"
  ON rooms FOR ALL USING (auth.role() = 'authenticated');

-- Reservations: public insert, authenticated full access
CREATE POLICY "Anyone can create a reservation"
  ON reservations FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view all reservations"
  ON reservations FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can update reservations"
  ON reservations FOR UPDATE USING (auth.role() = 'authenticated');

-- Blocked dates: public read, authenticated write
CREATE POLICY "Public can read blocked dates"
  ON blocked_dates FOR SELECT USING (true);

CREATE POLICY "Admins can manage blocked dates"
  ON blocked_dates FOR ALL USING (auth.role() = 'authenticated');

-- ── Seed Data ─────────────────────────────────────────────

INSERT INTO rooms (slug, name_es, name_en, description_es, description_en, capacity, price_per_night, amenities, images) VALUES
(
  'doble',
  'Habitación Doble',
  'Double Room',
  '2 camas matrimoniales. Perfecta para parejas o viajeros. Cuenta con TV, WiFi de alta velocidad y baño privado con agua caliente.',
  '2 queen beds. Perfect for couples or solo travelers. Includes TV, high-speed WiFi, and private bathroom with hot water.',
  2, 85.00,
  '["WiFi", "TV", "Baño Privado"]',
  '["https://hosteriacaballocampana.odoo.com/web/image/478-79e4f5b4/habitacion%20matrimonial%2010.webp"]'
),
(
  'triple',
  'Habitación Triple',
  'Triple Room',
  '2 camas matrimoniales y 1 individual. Ideal para grupos o familias de hasta 3 personas. TV, WiFi y baño privado.',
  '2 queen beds and 1 single. Ideal for small groups or families up to 3. TV, WiFi and private bathroom.',
  3, 110.00,
  '["WiFi", "TV", "Baño Privado"]',
  '["https://hosteriacaballocampana.odoo.com/web/image/475-5c3d40da/habitacion%20triple%207.webp"]'
),
(
  'familiar',
  'Habitación Familiar',
  'Family Room',
  '2 camas matrimoniales y 2 individuales. Amplia habitación diseñada para familias de hasta 5 personas. WiFi, TV y baño privado.',
  '2 queen beds and 2 singles. Spacious room designed for families of up to 5. WiFi, TV and private bathroom.',
  5, 150.00,
  '["WiFi", "TV", "Baño Privado"]',
  '["https://hosteriacaballocampana.odoo.com/web/image/503-9f4a417a/hab%20triple%202.webp"]'
),
(
  'cabana',
  'Cabaña',
  'Cabin',
  'Cabaña de 2 plantas con sala de estar, TV, WiFi y baño privado. Cuenta con 1 cama king, 1 individual y 2 matrimoniales. Perfecta para grupos y familias grandes de hasta 6 personas.',
  '2-story cabin with lounge, TV, WiFi and private bathroom. Features 1 king bed, 1 single and 2 queen beds. Perfect for large groups up to 6.',
  6, 200.00,
  '["WiFi", "TV", "Baño Privado", "Sala de Estar"]',
  '["https://hosteriacaballocampana.odoo.com/web/image/477-0540b2d9/caba%C3%B1a%20segunda%20planta%201%20%281%29.webp"]'
)
ON CONFLICT (slug) DO NOTHING;
