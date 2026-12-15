-- CR-003: speed up portfolio lookups by user
CREATE INDEX IF NOT EXISTS idx_portfolio_items_user_id ON portfolio_items(user_id);
