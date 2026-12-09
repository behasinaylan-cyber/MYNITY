
BEGIN;

-- Comptes utilisateurs
CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL,
  username TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  birth_date DATE NOT NULL,
  email_verified_at TIMESTAMPTZ,
  account_status TEXT NOT NULL DEFAULT 'active'
    CHECK (account_status IN ('active', 'suspended', 'pending_deletion')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Un email ne peut être utilisé que par un seul compte
CREATE UNIQUE INDEX users_email_unique
ON users (LOWER(BTRIM(email)));

-- Un pseudo ne peut être utilisé que par un seul compte,
-- même si les majuscules et minuscules diffèrent
CREATE UNIQUE INDEX users_username_unique
ON users (LOWER(BTRIM(username)));

-- Profils utilisateurs
CREATE TABLE profiles (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name VARCHAR(50),
  bio VARCHAR(300),
  avatar_url TEXT,
  banner_url TEXT,
  visibility TEXT NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Abonnements entre utilisateurs
CREATE TABLE follows (
  follower_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  followed_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (follower_id, followed_id),

  CHECK (follower_id <> followed_id)
);

CREATE INDEX follows_followed_id_index
ON follows (followed_id);

COMMIT;
