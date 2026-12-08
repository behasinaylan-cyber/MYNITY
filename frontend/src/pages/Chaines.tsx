
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Plus,
  Search,
  Users,
  Trash2,
  Edit3,
  Send,
  Image,
  ShieldCheck,
  Crown,
  PenLine,
  Eye,
  X,
} from "lucide-react";

type ChannelRole = "Propriétaire" | "Administrateur" | "Éditeur" | "Modérateur";

type ChannelMember = {
  id: string;
  username: string;
  role: ChannelRole;
};

type ChannelPost = {
  id: string;
  content: string;
  status: "Brouillon" | "Publié";
  createdAt: string;
  author: string;
};

type Channel = {
  id: string;
  name: string;
  handle: string;
  description: string;
  category: string;
  avatar: string;
  banner: string;
  members: ChannelMember[];
  posts: ChannelPost[];
  createdAt: string;
};

const STORAGE_KEY = "mynity-demo-channels";

const demoChannels: Channel[] = [
  {
    id: "channel-1",
    name: "Studio créatif",
    handle: "studio-creatif",
    description: "Un espace pour partager nos créations et nos idées.",
    category: "Création",
    avatar: "SC",
    banner: "",
    createdAt: new Date().toISOString(),
    members: [
      { id: "member-1", username: "Martin", role: "Propriétaire" },
      { id: "member-2", username: "Ylan", role: "Éditeur" },
      { id: "member-3", username: "Camille", role: "Modérateur" },
    ],
    posts: [
      {
        id: "post-1",
        content: "Bienvenue sur notre chaîne collective !",
        status: "Publié",
        createdAt: new Date().toISOString(),
        author: "Martin",
      },
      {
        id: "post-2",
        content: "Préparation de notre prochain projet.",
        status: "Brouillon",
        createdAt: new Date().toISOString(),
        author: "Ylan",
      },
    ],
  },
  {
    id: "channel-2",
    name: "Les créateurs",
    handle: "les-createurs",
    description: "Des projets, des idées et de la créativité.",
    category: "Communauté",
    avatar: "LC",
    banner: "",
    createdAt: new Date().toISOString(),
    members: [
      { id: "member-4", username: "Alex", role: "Propriétaire" },
      { id: "member-5", username: "Noah", role: "Administrateur" },
    ],
    posts: [],
  },
];

function loadChannels(): Channel[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return demoChannels;

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Channel[]) : demoChannels;
  } catch {
    return demoChannels;
  }
}

function getRoleIcon(role: ChannelRole) {
  switch (role) {
    case "Propriétaire":
      return <Crown size={15} />;
    case "Administrateur":
      return <ShieldCheck size={15} />;
    case "Éditeur":
      return <PenLine size={15} />;
    case "Modérateur":
      return <Eye size={15} />;
  }
}

export default function Chaines() {
  const [channels, setChannels] = useState<Channel[]>(loadChannels);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editing, setEditing] = useState(false);
  const [newMember, setNewMember] = useState("");
  const [memberRole, setMemberRole] = useState<ChannelRole>("Éditeur");
  const [postContent, setPostContent] = useState("");

  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Création");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(channels));
  }, [channels]);

  const selectedChannel = channels.find(
    (channel) => channel.id === selectedId,
  );

  const filteredChannels = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return channels;

    return channels.filter(
      (channel) =>
        channel.name.toLowerCase().includes(query) ||
        channel.handle.toLowerCase().includes(query) ||
        channel.description.toLowerCase().includes(query),
    );
  }, [channels, search]);

  function resetForm() {
    setName("");
    setHandle("");
    setDescription("");
    setCategory("Création");
    setEditing(false);
    setShowCreate(false);
  }

  function openCreateForm() {
    setName("");
    setHandle("");
    setDescription("");
    setCategory("Création");
    setEditing(false);
    setShowCreate(true);
  }

  function openEditForm(channel: Channel) {
    setName(channel.name);
    setHandle(channel.handle);
    setDescription(channel.description);
    setCategory(channel.category);
    setEditing(true);
    setShowCreate(true);
  }

  function handleSaveChannel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedHandle = handle
      .trim()
      .toLowerCase()
      .replace(/^@/, "")
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    if (!name.trim() || !normalizedHandle) return;

    const duplicate = channels.some(
      (channel) =>
        channel.handle === normalizedHandle &&
        channel.id !== selectedId,
    );

    if (duplicate) {
      alert("Cet identifiant est déjà utilisé.");
      return;
    }

    if (editing && selectedChannel) {
      setChannels((current) =>
        current.map((channel) =>
          channel.id === selectedChannel.id
            ? {
                ...channel,
                name: name.trim(),
                handle: normalizedHandle,
                description: description.trim(),
                category,
              }
            : channel,
        ),
      );
    } else {
      const newChannel: Channel = {
        id: crypto.randomUUID(),
        name: name.trim(),
        handle: normalizedHandle,
        description: description.trim(),
        category,
        avatar: name.trim().slice(0, 2).toUpperCase(),
        banner: "",
        createdAt: new Date().toISOString(),
        members: [
          {
            id: crypto.randomUUID(),
            username: "Martin",
            role: "Propriétaire",
          },
        ],
        posts: [],
      };

      setChannels((current) => [newChannel, ...current]);
      setSelectedId(newChannel.id);
    }

    resetForm();
  }

  function deleteChannel(channel: Channel) {
    if (
      !window.confirm(
        `Supprimer la chaîne "${channel.name}" de cette démonstration ?`,
      )
    ) {
      return;
    }

    setChannels((current) =>
      current.filter((item) => item.id !== channel.id),
    );
    setSelectedId(null);
  }

  function addMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedChannel || !newMember.trim()) return;

    const username = newMember.trim().replace(/^@/, "");

    const alreadyExists = selectedChannel.members.some(
      (member) => member.username.toLowerCase() === username.toLowerCase(),
    );

    if (alreadyExists) {
      alert("Ce membre est déjà dans la chaîne.");
      return;
    }

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? {
              ...channel,
              members: [
                ...channel.members,
                {
                  id: crypto.randomUUID(),
                  username,
                  role: memberRole,
                },
              ],
            }
          : channel,
      ),
    );

    setNewMember("");
  }

  function changeMemberRole(memberId: string, role: ChannelRole) {
    if (!selectedChannel) return;

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? {
              ...channel,
              members: channel.members.map((member) =>
                member.id === memberId && member.role !== "Propriétaire"
                  ? { ...member, role }
                  : member,
              ),
            }
          : channel,
      ),
    );
  }

  function removeMember(memberId: string) {
    if (!selectedChannel) return;

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? {
              ...channel,
              members: channel.members.filter(
                (member) =>
                  member.id !== memberId ||
                  member.role === "Propriétaire",
              ),
            }
          : channel,
      ),
    );
  }

  function createPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedChannel || !postContent.trim()) return;

    const newPost: ChannelPost = {
      id: crypto.randomUUID(),
      content: postContent.trim(),
      status: "Brouillon",
      createdAt: new Date().toISOString(),
      author: "Martin",
    };

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? { ...channel, posts: [newPost, ...channel.posts] }
          : channel,
      ),
    );

    setPostContent("");
  }

  function updatePostStatus(postId: string) {
    if (!selectedChannel) return;

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? {
              ...channel,
              posts: channel.posts.map((post) =>
                post.id === postId
                  ? {
                      ...post,
                      status:
                        post.status === "Publié" ? "Brouillon" : "Publié",
                    }
                  : post,
              ),
            }
          : channel,
      ),
    );
  }

  function deletePost(postId: string) {
    if (!selectedChannel) return;

    setChannels((current) =>
      current.map((channel) =>
        channel.id === selectedChannel.id
          ? {
              ...channel,
              posts: channel.posts.filter((post) => post.id !== postId),
            }
          : channel,
      ),
    );
  }

  if (selectedChannel) {
    return (
      <main className="page-container channels-page">
        <button
          className="channel-back-button"
          onClick={() => setSelectedId(null)}
        >
          ← Retour aux chaînes
        </button>

        <section className="channel-detail-header">
          <div className="channel-detail-banner">
            <div className="channel-large-avatar">
              {selectedChannel.avatar}
            </div>
          </div>

          <div className="channel-detail-information">
            <div>
              <span className="page-eyebrow">CHAÎNE COLLECTIVE</span>
              <h1>{selectedChannel.name}</h1>
              <p>@{selectedChannel.handle}</p>
              <p>{selectedChannel.description}</p>
              <span className="channel-category">
                {selectedChannel.category}
              </span>
            </div>

            <div className="channel-detail-actions">
              <button
                className="button button-secondary"
                onClick={() => openEditForm(selectedChannel)}
              >
                <Edit3 size={16} />
                Modifier
              </button>

              <button
                className="button button-danger"
                onClick={() => deleteChannel(selectedChannel)}
              >
                <Trash2 size={16} />
                Supprimer
              </button>
            </div>
          </div>
        </section>

        <div className="channel-workspace">
          <section className="channel-workspace-main">
            <div className="channel-section-heading">
              <div>
                <h2>Publications</h2>
                <p>Prépare et organise les contenus de ta chaîne.</p>
              </div>
            </div>

            <form className="channel-post-form" onSubmit={createPost}>
              <textarea
                value={postContent}
                onChange={(event) => setPostContent(event.target.value)}
                placeholder="Préparer une publication pour la chaîne..."
                rows={4}
                maxLength={2000}
              />
              <div className="channel-post-form-footer">
                <span>{postContent.length}/2000</span>
                <button
                  className="button button-primary"
                  type="submit"
                  disabled={!postContent.trim()}
                >
                  <Plus size={16} />
                  Créer un brouillon
                </button>
              </div>
            </form>

            <div className="channel-post-list">
              {selectedChannel.posts.length > 0 ? (
                selectedChannel.posts.map((post) => (
                  <article className="channel-post-card" key={post.id}>
                    <div className="channel-post-top">
                      <span
                        className={`channel-post-status ${
                          post.status === "Publié" ? "published" : "draft"
                        }`}
                      >
                        {post.status}
                      </span>
                      <span>
                        {new Date(post.createdAt).toLocaleDateString("fr-FR")}
                      </span>
                    </div>

                    <p>{post.content}</p>

                    <div className="channel-post-bottom">
                      <span>Créé par {post.author}</span>
                      <div>
                        <button
                          className="channel-text-action"
                          onClick={() => updatePostStatus(post.id)}
                        >
                          <Send size={14} />
                          {post.status === "Publié"
                            ? "Remettre en brouillon"
                            : "Publier"}
                        </button>
                        <button
                          className="channel-text-action danger"
                          onClick={() => deletePost(post.id)}
                        >
                          <Trash2 size={14} />
                          Supprimer
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="channel-empty">
                  <Image size={27} />
                  <h3>Aucune publication</h3>
                  <p>Les contenus de cette chaîne apparaîtront ici.</p>
                </div>
              )}
            </div>
          </section>

          <aside className="channel-members-panel">
            <div className="channel-section-heading">
              <div>
                <h2>Membres</h2>
                <p>{selectedChannel.members.length} membre(s)</p>
              </div>
              <Users size={20} />
            </div>

            <form className="channel-member-form" onSubmit={addMember}>
              <input
                value={newMember}
                onChange={(event) => setNewMember(event.target.value)}
                placeholder="Pseudo du membre"
                maxLength={30}
              />

              <select
                value={memberRole}
                onChange={(event) =>
                  setMemberRole(event.target.value as ChannelRole)
                }
              >
                <option value="Administrateur">Administrateur</option>
                <option value="Éditeur">Éditeur</option>
                <option value="Modérateur">Modérateur</option>
              </select>

              <button
                className="button button-secondary"
                type="submit"
                disabled={!newMember.trim()}
              >
                <Plus size={15} />
                Ajouter
              </button>
            </form>

            <div className="channel-member-list">
              {selectedChannel.members.map((member) => (
                <div className="channel-member" key={member.id}>
                  <div className="channel-member-avatar">
                    {member.username.slice(0, 1).toUpperCase()}
                  </div>

                  <div className="channel-member-info">
                    <strong>{member.username}</strong>
                    <span>{getRoleIcon(member.role)} {member.role}</span>
                  </div>

                  {member.role !== "Propriétaire" && (
                    <div className="channel-member-controls">
                      <select
                        value={member.role}
                        onChange={(event) =>
                          changeMemberRole(
                            member.id,
                            event.target.value as ChannelRole,
                          )
                        }
                        aria-label={`Rôle de ${member.username}`}
                      >
                        <option value="Administrateur">Administrateur</option>
                        <option value="Éditeur">Éditeur</option>
                        <option value="Modérateur">Modérateur</option>
                      </select>
                      <button
                        className="channel-icon-button"
                        onClick={() => removeMember(member.id)}
                        aria-label={`Retirer ${member.username}`}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="channel-permission-notice">
              Les rôles sont simulés dans cette démonstration. Les permissions
              réelles devront être vérifiées côté serveur.
            </p>
          </aside>
        </div>

        {showCreate && (
          <ChannelForm
            name={name}
            handle={handle}
            description={description}
            category={category}
            editing={editing}
            onNameChange={setName}
            onHandleChange={setHandle}
            onDescriptionChange={setDescription}
            onCategoryChange={setCategory}
            onSubmit={handleSaveChannel}
            onClose={resetForm}
          />
        )}
      </main>
    );
  }

  return (
    <main className="page-container channels-page">
      <header className="page-header channels-header">
        <div>
          <span className="page-eyebrow">CRÉER ENSEMBLE</span>
          <h1>Chaînes collectives</h1>
          <p>Des identités communes pour partager vos créations.</p>
        </div>

        <button className="button button-primary" onClick={openCreateForm}>
          <Plus size={17} />
          Créer une chaîne
        </button>
      </header>

      <div className="channels-search">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher une chaîne..."
        />
      </div>

      <div className="channels-grid">
        {filteredChannels.map((channel) => (
          <article className="channel-card" key={channel.id}>
            <div className="channel-card-banner">
              <div className="channel-card-avatar">{channel.avatar}</div>
            </div>

            <div className="channel-card-content">
              <span className="channel-category">{channel.category}</span>
              <h2>{channel.name}</h2>
              <span className="channel-handle">@{channel.handle}</span>
              <p>{channel.description || "Aucune description."}</p>

              <div className="channel-card-stats">
                <span>
                  <Users size={15} />
                  {channel.members.length} membres
                </span>
                <span>
                  <Image size={15} />
                  {channel.posts.length} publications
                </span>
              </div>

              <button
                className="button button-secondary channel-open-button"
                onClick={() => setSelectedId(channel.id)}
              >
                Ouvrir la chaîne
              </button>
            </div>
          </article>
        ))}

        {filteredChannels.length === 0 && (
          <div className="channel-empty">
            <Search size={27} />
            <h3>Aucune chaîne trouvée</h3>
            <p>Essaie avec un autre nom ou identifiant.</p>
          </div>
        )}
      </div>

      {showCreate && (
        <ChannelForm
          name={name}
          handle={handle}
          description={description}
          category={category}
          editing={editing}
          onNameChange={setName}
          onHandleChange={setHandle}
          onDescriptionChange={setDescription}
          onCategoryChange={setCategory}
          onSubmit={handleSaveChannel}
          onClose={resetForm}
        />
      )}
    </main>
  );
}

type ChannelFormProps = {
  name: string;
  handle: string;
  description: string;
  category: string;
  editing: boolean;
  onNameChange: (value: string) => void;
  onHandleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

function ChannelForm({
  name,
  handle,
  description,
  category,
  editing,
  onNameChange,
  onHandleChange,
  onDescriptionChange,
  onCategoryChange,
  onSubmit,
  onClose,
}: ChannelFormProps) {
  return (
    <div className="channel-modal-backdrop" onClick={onClose}>
      <section
        className="channel-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="channel-modal-header">
          <div>
            <span className="page-eyebrow">IDENTITÉ COLLECTIVE</span>
            <h2>{editing ? "Modifier la chaîne" : "Nouvelle chaîne"}</h2>
          </div>
          <button
            className="channel-icon-button"
            onClick={onClose}
            aria-label="Fermer"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <label>
            Nom de la chaîne
            <input
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="Ex : Studio créatif"
              maxLength={40}
              required
            />
          </label>

          <label>
            Identifiant public
            <input
              value={handle}
              onChange={(event) => onHandleChange(event.target.value)}
              placeholder="ex : studio-creatif"
              maxLength={40}
              required
            />
            <span className="channel-form-hint">
              Il sera affiché sous la forme @identifiant.
            </span>
          </label>

          <label>
            Description
            <textarea
              value={description}
              onChange={(event) => onDescriptionChange(event.target.value)}
              placeholder="Présente ta chaîne..."
              rows={3}
              maxLength={300}
            />
          </label>

          <label>
            Catégorie
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
            >
              <option>Création</option>
              <option>Divertissement</option>
              <option>Éducation</option>
              <option>Gaming</option>
              <option>Musique</option>
              <option>Communauté</option>
              <option>Autre</option>
            </select>
          </label>

          <div className="channel-modal-actions">
            <button
              className="button button-secondary"
              type="button"
              onClick={onClose}
            >
              Annuler
            </button>
            <button className="button button-primary" type="submit">
              {editing ? "Enregistrer" : "Créer la chaîne"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
