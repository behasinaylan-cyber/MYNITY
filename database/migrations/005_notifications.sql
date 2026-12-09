
BEGIN;

-- Notifications des utilisateurs
CREATE TABLE notifications (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

  recipient_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,

  actor_id BIGINT
    REFERENCES users(id) ON DELETE SET NULL,

  type TEXT NOT NULL CHECK (
    type IN (
      'follow',
      'like',
      'comment',
      'group_invitation',
      'project_invitation',
      'project_update',
      'channel_post',
      'channel_member',
      'message',
      'system'
    )
  ),

  title VARCHAR(150) NOT NULL,
  content TEXT,

  -- Identifiant de la ressource liée à la notification
  resource_type TEXT,
  resource_id BIGINT,

  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read_at TIMESTAMPTZ,

  CHECK (
    (is_read = FALSE AND read_at IS NULL)
    OR
    (is_read = TRUE AND read_at IS NOT NULL)
  )
);

-- Notifications d'un utilisateur, des plus récentes aux plus anciennes
CREATE INDEX notifications_recipient_created_index
ON notifications (recipient_id, created_at DESC);

-- Retrouver rapidement les notifications non lues
CREATE INDEX notifications_unread_index
ON notifications (recipient_id, created_at DESC)
WHERE is_read = FALSE;

COMMIT;
