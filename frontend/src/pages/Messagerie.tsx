
import "./messagerie.css";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Send,
  Plus,
  MessageCircle,
  Users,
  CheckCheck,
} from "lucide-react";

type Message = {
  id: string;
  sender: "me" | "other";
  content: string;
  date: string;
};

type Participant = {
  id: string;
  name: string;
  username: string;
};

type Conversation = {
  id: string;
  name: string;
  username: string;
  group: boolean;
  participants: Participant[];
  unread: number;
  messages: Message[];
};

const STORAGE_KEY = "mynity-demo-messages";

const initialConversations: Conversation[] = [
  {
    id: "1",
    name: "Ylan",
    username: "@ylan",
    group: false,
    participants: [
  {
    id: "user-1",
    name: "Martin",
    username: "@martin",
  },
  {
    id: "user-2",
    name: "Ylan",
    username: "@ylan",
  },
],
    unread: 1,
    messages: [
      {
        id: "1",
        sender: "other",
        content: "On avance sur MYNITY ?",
        date: new Date().toISOString(),
      },
      {
        id: "2",
        sender: "me",
        content: "Oui, on développe la messagerie !",
        date: new Date().toISOString(),
      },
    ],
  },
  {
    id: "2",
    name: "Studio créatif",
    username: "3 membres",
    group: true,
    participants: [
  {
    id: "user-1",
    name: "Martin",
    username: "@martin",
  },
  {
    id: "user-2",
    name: "Ylan",
    username: "@ylan",
  },
  {
    id: "user-3",
    name: "Alex",
    username: "@alex",
  },
],
    unread: 0,
    messages: [
      {
        id: "3",
        sender: "other",
        content: "Bienvenue dans notre espace de discussion.",
        date: new Date().toISOString(),
      },
    ],
  },
];

export default function Messagerie() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialConversations;
    } catch {
      return initialConversations;
    }
  });

 const [activeId, setActiveId] = useState(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const conversations: Conversation[] = saved
      ? JSON.parse(saved)
      : initialConversations;

    return conversations[0]?.id ?? "";
  } catch {
    return initialConversations[0]?.id ?? "";
  }
});
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [newContact, setNewContact] = useState("");
  const [showNewContact, setShowNewContact] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) =>
      conversation.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [conversations, search]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const content = message.trim();

    if (!content || !activeConversation) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      sender: "me",
      content,
      date: new Date().toISOString(),
    };

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeId
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
              unread: 0,
            }
          : conversation
      )
    );

    setMessage("");
  }

  function createConversation(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const username = newContact.trim().replace(/^@/, "");

  if (!username) return;

  const existing = conversations.find(
    (conversation) =>
      conversation.username.toLowerCase() === `@${username.toLowerCase()}`
  );

  if (existing) {
    setActiveId(existing.id);
    setShowNewContact(false);
    setNewContact("");
    return;
  }

  const conversation: Conversation = {
    id: crypto.randomUUID(),
    name: username,
    username: `@${username}`,
    group: false,
    participants: [
      {
        id: "user-1",
        name: "Martin",
        username: "@martin",
      },
      {
        id: crypto.randomUUID(),
        name: username,
        username: `@${username}`,
      },
    ],
    unread: 0,
    messages: [],
  };

  setConversations((current) => [conversation, ...current]);
  setActiveId(conversation.id);
  setShowNewContact(false);
  setNewContact("");
}

  return (
    <main className="messaging-page">
      <header className="messaging-heading">
        <div>
          <span className="messaging-eyebrow">COMMUNICATION</span>
          <h1>Messagerie</h1>
          <p>Discute et construis tes projets avec la communauté.</p>
        </div>

        <button
          className="messaging-new-button"
          onClick={() => setShowNewContact(!showNewContact)}
        >
          <Plus size={18} />
          Nouvelle conversation
        </button>
      </header>

      {showNewContact && (
        <form className="messaging-new-form" onSubmit={createConversation}>
          <input
            value={newContact}
            onChange={(event) => setNewContact(event.target.value)}
            placeholder="Pseudo de l'utilisateur"
            maxLength={30}
            required
          />
          <button type="submit">Créer</button>
        </form>
      )}

      <section className="messaging-layout">
        <aside className="messaging-sidebar">
          <div className="messaging-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher une conversation..."
            />
          </div>

          <div className="messaging-sidebar-title">
            <h2>Conversations</h2>
            <span>{conversations.length}</span>
          </div>

          <div className="messaging-conversation-list">
            {filteredConversations.map((conversation) => {
              const lastMessage =
                conversation.messages[conversation.messages.length - 1];

              return (
                <button
                  key={conversation.id}
                  className={`messaging-conversation ${
                    activeId === conversation.id ? "active" : ""
                  }`}
                  onClick={() => setActiveId(conversation.id)}
                >
                  <span className="messaging-avatar">
                    {conversation.group ? (
                      <Users size={20} />
                    ) : (
                      conversation.name.charAt(0).toUpperCase()
                    )}
                  </span>

                  <span className="messaging-conversation-info">
                    <strong>{conversation.name}</strong>
                    <small>{lastMessage?.content ?? "Nouvelle conversation"}</small>
                  </span>

                  {conversation.unread > 0 && (
                    <span className="messaging-unread">
                      {conversation.unread}
                    </span>
                  )}
                </button>
              );
            })}

            {filteredConversations.length === 0 && (
              <p className="messaging-empty">
                Aucune conversation trouvée.
              </p>
            )}
          </div>
        </aside>

        <section className="messaging-chat">
          {activeConversation ? (
            <>
              <header className="messaging-chat-header">
                <span className="messaging-avatar">
                  {activeConversation.group ? (
                    <Users size={20} />
                  ) : (
                    activeConversation.name.charAt(0).toUpperCase()
                  )}
                </span>

                <div>
                  <strong>{activeConversation.name}</strong>
                  <small>{activeConversation.username}</small>
                </div>
              </header>

              <div className="messaging-messages">
                {activeConversation.messages.map((item) => (
                  <div
                    key={item.id}
                    className={`messaging-message ${
                      item.sender === "me" ? "mine" : "theirs"
                    }`}
                  >
                    <p>{item.content}</p>
                    <small>
                      {new Date(item.date).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {item.sender === "me" && (
                        <CheckCheck size={13} />
                      )}
                    </small>
                  </div>
                ))}

                {activeConversation.messages.length === 0 && (
                  <div className="messaging-empty-chat">
                    <MessageCircle size={30} />
                    <p>Début de votre conversation.</p>
                  </div>
                )}
              </div>

              <form className="messaging-composer" onSubmit={sendMessage}>
                <input
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Écris ton message..."
                  maxLength={2000}
                />
                <button type="submit" disabled={!message.trim()}>
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            <div className="messaging-empty-chat">
              <MessageCircle size={36} />
              <h2>Ta messagerie</h2>
              <p>Sélectionne une conversation pour commencer.</p>
            </div>
          )}
        </section>
      </section>

      <p className="messaging-demo-notice">
        Version de démonstration locale — les messages ne sont pas transmis
        à d'autres utilisateurs.
      </p>
    </main>
  );
}
