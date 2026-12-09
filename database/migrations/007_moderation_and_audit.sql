
BEGIN;

-- Signalements de contenus, profils, groupes et chaînes
CREATE TABLE reports (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reporter_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE RESTRICT,
  target_type TEXT NOT NULL
    CHECK (target_type IN ('user', 'post', 'comment', 'group', 'channel')),
  target_id BIGINT NOT NULL,
  reason TEXT NOT NULL
    CHECK (LENGTH(BTRIM(reason)) > 0),
  details TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'reviewing', 'resolved', 'rejected')),
  reviewed_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX reports_status_created_index
ON reports (status, created_at DESC);

CREATE INDEX reports_reporter_id_index
ON reports (reporter_id);

CREATE INDEX reports_target_index
ON reports (target_type, target_id);

-- Blocages entre utilisateurs
CREATE TABLE blocks (
  blocker_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,
  blocked_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (blocker_id, blocked_id),
  CHECK (blocker_id <> blocked_id)
);

CREATE INDEX blocks_blocked_id_index
ON blocks (blocked_id);

-- Rôles d'administration
CREATE TABLE admin_roles (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  role TEXT NOT NULL
    CHECK (role IN ('super_admin', 'administrator', 'moderator')),
  assigned_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE (user_id, role)
);

-- Actions de modération
CREATE TABLE moderation_actions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  moderator_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE RESTRICT,
  report_id BIGINT REFERENCES reports(id) ON DELETE SET NULL,
  action_type TEXT NOT NULL
    CHECK (action_type IN (
      'warning',
      'content_removal',
      'account_suspension',
      'account_restriction',
      'report_rejection',
      'other'
    )),
  target_type TEXT NOT NULL
    CHECK (target_type IN ('user', 'post', 'comment', 'group', 'channel')),
  target_id BIGINT NOT NULL,
  reason TEXT NOT NULL,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX moderation_actions_target_index
ON moderation_actions (target_type, target_id);

CREATE INDEX moderation_actions_moderator_index
ON moderation_actions (moderator_id, created_at DESC);

-- Journal des actions sensibles
CREATE TABLE audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT,
  resource_id BIGINT,
  details JSONB NOT NULL DEFAULT '{}'::JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX audit_logs_actor_created_index
ON audit_logs (actor_id, created_at DESC);

CREATE INDEX audit_logs_resource_index
ON audit_logs (resource_type, resource_id);

COMMIT;
