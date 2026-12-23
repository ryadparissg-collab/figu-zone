CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  status TEXT DEFAULT 'pending',
  payment_provider TEXT,
  payment_ref TEXT,
  shipping_zone TEXT DEFAULT 'FR',
  shipping_cents INTEGER DEFAULT 0,
  total_cents INTEGER NOT NULL,
  items_json JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
