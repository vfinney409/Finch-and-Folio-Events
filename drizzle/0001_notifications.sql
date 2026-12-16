ALTER TABLE inquiries ADD COLUMN notification_state TEXT NOT NULL DEFAULT 'off';
--> statement-breakpoint
ALTER TABLE inquiries ADD COLUMN notification_id TEXT;
--> statement-breakpoint
CREATE INDEX pending_notifications ON inquiries(notification_state,received_at);
