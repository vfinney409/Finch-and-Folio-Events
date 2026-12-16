CREATE TABLE inquiries (
  id TEXT PRIMARY KEY NOT NULL,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  names TEXT NOT NULL,
  email TEXT NOT NULL,
  wedding_date TEXT,
  location TEXT,
  service TEXT NOT NULL,
  plans TEXT
);
--> statement-breakpoint
CREATE TABLE inquiry_limits (
  bucket TEXT PRIMARY KEY NOT NULL,
  expires INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);
