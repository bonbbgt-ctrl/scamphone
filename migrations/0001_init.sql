CREATE TABLE IF NOT EXISTS reports (
 id TEXT PRIMARY KEY, phone TEXT NOT NULL, category TEXT NOT NULL, content TEXT NOT NULL,
 amount INTEGER NOT NULL DEFAULT 0, lost INTEGER NOT NULL DEFAULT 0 CHECK(lost IN(0,1)),
 channel TEXT NOT NULL DEFAULT '', happened_when TEXT NOT NULL DEFAULT '', evidence_count INTEGER NOT NULL DEFAULT 0,
 anonymous INTEGER NOT NULL DEFAULT 1, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN('pending','ok','no')),
 rejection_reason TEXT NOT NULL DEFAULT '', reviewed_at TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_reports_phone_status ON reports(phone,status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_status_created ON reports(status,created_at DESC);
CREATE TABLE IF NOT EXISTS comments (
 id TEXT PRIMARY KEY, phone TEXT NOT NULL, content TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'other',
 lost INTEGER NOT NULL DEFAULT 0 CHECK(lost IN(0,1)), flagged INTEGER NOT NULL DEFAULT 0 CHECK(flagged IN(0,1)),
 hidden INTEGER NOT NULL DEFAULT 0 CHECK(hidden IN(0,1)), created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_comments_phone_created ON comments(phone,created_at DESC);
CREATE TABLE IF NOT EXISTS unlist_requests (
 id TEXT PRIMARY KEY, phone TEXT NOT NULL, role TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '',
 reason TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '', file_count INTEGER NOT NULL DEFAULT 0,
 step INTEGER NOT NULL DEFAULT 0, days_left INTEGER NOT NULL DEFAULT 3, result TEXT,
 rejection_reason TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_unlist_created ON unlist_requests(created_at DESC);
CREATE TABLE IF NOT EXISTS phone_flags (
 phone TEXT PRIMARY KEY, score_override INTEGER, whitelisted INTEGER NOT NULL DEFAULT 0,
 pinned INTEGER NOT NULL DEFAULT 0, category TEXT NOT NULL DEFAULT 'other', updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS phone_votes (
 id TEXT PRIMARY KEY, phone TEXT NOT NULL, vote TEXT NOT NULL CHECK(vote IN('safe','scam')), created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_phone_votes_phone ON phone_votes(phone,created_at DESC);
CREATE TABLE IF NOT EXISTS app_settings(setting_key TEXT PRIMARY KEY,value_json TEXT NOT NULL,updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS rate_limits(ip_hash TEXT NOT NULL,action TEXT NOT NULL,window_start INTEGER NOT NULL,hit_count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(ip_hash,action));
