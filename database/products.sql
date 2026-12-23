CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  height_cm INTEGER DEFAULT 20,
  box_included BOOLEAN DEFAULT TRUE,
  stock INTEGER DEFAULT 10,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO products (slug, name, price_cents, height_cm, box_included, stock, description, image_url) VALUES
  ('shenron', 'Shenron', 2000, 20, TRUE, 10, 'Figurine Shenron 20 cm avec boîte incluse.', 'assets/shenron.jpg'),
  ('zoro', 'Zoro', 2500, 20, TRUE, 10, 'Figurine Roronoa Zoro 20 cm avec boîte incluse.', 'assets/zoro.jpg'),
  ('gohan', 'Gohan', 2000, 20, TRUE, 10, 'Figurine Gohan 20 cm avec boîte incluse.', 'assets/gohan.jpg'),
  ('trunks', 'Trunks', 2000, 20, TRUE, 10, 'Figurine Trunks 20 cm avec boîte incluse.', 'assets/trunks.jpg'),
  ('goku-ssj4', 'Goku SSJ4', 2000, 20, TRUE, 10, 'Figurine Goku SSJ4 20 cm avec boîte incluse.', 'assets/goku-ssj4.jpg')
ON CONFLICT (slug) DO NOTHING;
