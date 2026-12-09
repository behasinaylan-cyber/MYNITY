
BEGIN;

-- Conversations privées ou de groupe
CREATE TABLE conversations (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  type TEXT NOT NULL DEFAULT 'direct'
    CHECK (type IN ('direct', 'group')),
  title VARCHAR(120),
  created_by BIGINT NOT NULL
    REFERENCES users(id) ON DELETE RESTRICT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Participants des conversations
CREATE TABLE conversation_members (
  conversation_id BIGINT NOT NULL
    REFERENCES conversations(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member'
    CHECK (role IN ('owner', 'member')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_read_at TIMESTAMPTZ,

  PRIMARY KEY (conversation_id, user_id)
);

CREATE INDEX conversation_members_user_id_index
ON conversation_members (user_id);

-- Messages
CREATE TABLE messages (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  conversation_id BIGINT NOT NULL
    REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE RESTRICT,
  content TEXT,
  type TEXT NOT NULL DEFAULT 'text'
    CHECK (type IN ('text', 'image', 'file', 'system')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  edited_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,

  CHECK (
    content IS NOT NULL
    OR type IN ('image', 'file', 'system')
  )
);

CREATE INDEX messages_conversation_created_index
ON messages (conversation_id, created_at DESC);

CREATE INDEX messages_sender_id_index
ON messages (sender_id);

-- Fichiers joints aux messages
CREATE TABLE message_attachments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  message_id BIGINT NOT NULL
    REFERENCES messages(id) ON DELETE CASCADE,
  uploaded_by BIGINT NOT NULL
    REFERENCES users(id) ON DELETE RESTRICT,
  file_name VARCHAR(255) NOT NULL,
  storage_key TEXT NOT NULL UNIQUE,
  mime_type VARCHAR(150),
  file_size BIGINT NOT NULL CHECK (file_size >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX message_attachments_message_id_index
ON message_attachments (message_id);

-- Demandes de conversation entre utilisateurs
CREATE TABLE message_requests (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  requester_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,
  recipient_id BIGINT NOT NULL
    REFERENCES users(id) ON DELETE CASCADE,
  conversation_id BIGINT
    REFERENCES conversations(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'refused', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  responded_at TIMESTAMPTZ,

  CHECK (requester_id <> recipient_id)
);

-- Une seule demande en attente par paire et par sens
CREATE UNIQUE INDEX message_requests_pending_unique
ON message_requests (requester_id, recipient_id)
WHERE status = 'pending';

CREATE INDEX message_requests_recipient_index
ON message_requests (recipient_id, created_at DESC);

COMMIT;
