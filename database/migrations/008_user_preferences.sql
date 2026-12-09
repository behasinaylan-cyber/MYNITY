
BEGIN;

-- Préférences générales des utilisateurs
CREATE TABLE user_preferences (
  user_id BIGINT PRIMARY KEY
    REFERENCES users(id) ON DELETE CASCADE,

  language VARCHAR(10) NOT NULL DEFAULT 'fr',
  theme TEXT NOT NULL DEFAULT 'dark'
    CHECK (theme IN ('light', 'dark', 'system')),

  profile_visibility TEXT NOT NULL DEFAULT 'public'
    CHECK (profile_visibility IN ('public', 'private')),

  allow_messages_from TEXT NOT NULL DEFAULT 'everyone'
    CHECK (allow_messages_from IN ('everyone', 'followers', 'nobody')),

  show_online_status BOOLEAN NOT NULL DEFAULT TRUE,
  show_activity_status BOOLEAN NOT NULL DEFAULT TRUE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Préférences des notifications
CREATE TABLE notification_preferences (
  user_id BIGINT PRIMARY KEY
    REFERENCES users(id) ON DELETE CASCADE,

  likes_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  comments_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  follows_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  group_invitations_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  project_updates_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  channel_posts_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  messages_enabled BOOLEAN NOT NULL DEFAULT TRUE,

  email_notifications_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  push_notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMIT;
