
BEGIN;

-- Chaînes collectives
CREATE TABLE channels (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  normalized_name VARCHAR(80) GENERATED ALWAYS AS (LOWER(BTRIM(name))) STORED,
  description VARCHAR(500),
  avatar_url TEXT,
  banner_url TEXT,
  category VARCHAR(80),
  visibility TEXT NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public', 'private')),
  owner_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CHECK (LENGTH(BTRIM(name)) > 0),
  UNIQUE (normalized_name)
);

CREATE INDEX channels_owner_id_index ON channels (owner_id);
CREATE INDEX channels_category_index ON channels (category);

-- Membres et rôles des chaînes collectives
CREATE TABLE channel_members (
  channel_id BIGINT NOT NULL REFERENCES channels(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'editor'
    CHECK (role IN ('owner', 'administrator', 'editor', 'moderator')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (channel_id, user_id)
);

CREATE INDEX channel_members_user_id_index
ON channel_members (user_id);

COMMIT;
