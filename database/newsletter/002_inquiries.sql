-- Website inquiries are stored before delivery is attempted so a lead is counted even if the email provider is down.
CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  form_type TEXT NOT NULL,
  interest TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  location TEXT,
  timing TEXT,
  body TEXT NOT NULL,
  delivery TEXT NOT NULL DEFAULT 'pending' CHECK (delivery IN ('pending', 'sent', 'failed')),
  delivery_detail TEXT
);
CREATE INDEX IF NOT EXISTS inquiries_created ON inquiries(created_at);
