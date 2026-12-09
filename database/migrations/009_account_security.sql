
BEGIN;

-- Sessions des utilisateurs
CREATE TABLE user_sessions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,

  -- On stocke uniquement l'empreinte du jeton, jamais le jeton brut
  token_hash TEXT NOT NULL UNIQUE,

  ip_address INET,
  user_agent TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_activity_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,

  CHECK (expires_at > created_at)
);

CREATE INDEX user_sessions_user_id_index
ON user_sessions (user_id);

CREATE INDEX user_sessions_expires_at_index
ON user_sessions (expires_at);

-- Événements d'authentification
CREATE TABLE authentication_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,

  event_type TEXT NOT NULL CHECK (
    event_type IN (
      'login_success',
      'login_failure',
      'logout',
      'password_change',
      'password_reset',
      'account_locked'
    )
  ),

  ip_address INET,
  user_agent TEXT,
  details JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX authentication_events_user_created_index
ON authentication_events (user_id, created_at DESC);

CREATE INDEX authentication_events_type_created_index
ON authentication_events (event_type, created_at DESC);

-- Alertes de sécurité
CREATE TABLE security_alerts (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,

  alert_type TEXT NOT NULL CHECK (
    alert_type IN (
      'new_login',
      'suspicious_activity',
      'multiple_failed_logins',
      'password_changed',
      'session_revoked',
      'other'
    )
  ),

  description TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read_at TIMESTAMPTZ
);

CREATE INDEX security_alerts_user_created_index
ON security_alerts (user_id, created_at DESC);

CREATE INDEX security_alerts_unread_index
ON security_alerts (user_id)
WHERE is_read = FALSE;

-- Événements liés aux limites de requêtes
CREATE TABLE rate_limit_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,

  ip_address INET,
  route TEXT NOT NULL,
  event_type TEXT NOT NULL
    CHECK (event_type IN ('limit_reached', 'blocked')),

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX rate_limit_events_created_index
ON rate_limit_events (created_at DESC);

CREATE INDEX rate_limit_events_user_created_index
ON rate_limit_events (user_id, created_at DESC);

COMMIT;
