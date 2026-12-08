
import { useEffect, useMemo, useState, type FormEvent } from "react";

type MemberRole = "Administrateur" | "Éditeur" | "Lecteur";

type GroupMember = {
  id: string;
  username: string;
  role: MemberRole;
  joinedAt: string;
};

type Group = {
  id: string;
  name: string;
  description: string;
  privacy: "Public" | "Privé";
  createdAt: string;
  members: GroupMember[];
  projectCount: number;
};

const STORAGE_KEY = "mynity-demo-groups";

const initialGroups: Group[] = [
  {
    id: "group-1",
    name: "Studio créatif",
    description: "Un espace pour imaginer et développer de nouveaux projets.",
    privacy: "Privé",
    createdAt: "2026-12-01",
    projectCount: 3,
    members: [
      {
        id: "member-1",
        username: "Martin",
        role: "Administrateur",
        joinedAt: "2026-12-01",
      },
      {
        id: "member-2",
        username: "Ylan",
        role: "Éditeur",
        joinedAt: "2026-12-02",
      },
      {
        id: "member-3",
        username: "Alex",
        role: "Lecteur",
        joinedAt: "2026-12-03",
      },
    ],
  },
  {
    id: "group-2",
    name: "Les créateurs",
    description: "Un groupe de démonstration autour de la création numérique.",
    privacy: "Public",
    createdAt: "2026-12-04",
    projectCount: 1,
    members: [
      {
        id: "member-4",
        username: "Martin",
        role: "Administrateur",
        joinedAt: "2026-12-04",
      },
      {
        id: "member-5",
        username: "Camille",
        role: "Éditeur",
        joinedAt: "2026-12-05",
      },
    ],
  },
];

function loadGroups(): Group[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialGroups;

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Group[]) : initialGroups;
  } catch {
    return initialGroups;
  }
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Groupes() {
  const [groups, setGroups] = useState<Group[]>(loadGroups);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<
    "groupes" | "invitations"
  >("groupes");

  const [groupName, setGroupName] = useState("");
  const [groupDescription, setGroupDescription] = useState("");
  const [groupPrivacy, setGroupPrivacy] = useState<"Public" | "Privé">(
    "Privé",
  );
  const [formError, setFormError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
  }, [groups]);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return groups;

    return groups.filter(
      (group) =>
        group.name.toLowerCase().includes(query) ||
        group.description.toLowerCase().includes(query),
    );
  }, [groups, search]);

  const selectedGroup =
    groups.find((group) => group.id === selectedGroupId) ?? null;

  function handleCreateGroup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const name = groupName.trim();
    const description = groupDescription.trim();

    if (name.length < 3) {
      setFormError("Le nom doit contenir au moins 3 caractères.");
      return;
    }

    if (name.length > 40) {
      setFormError("Le nom ne peut pas dépasser 40 caractères.");
      return;
    }

    if (description.length > 250) {
      setFormError("La description ne peut pas dépasser 250 caractères.");
      return;
    }

    const alreadyExists = groups.some(
      (group) => group.name.toLowerCase() === name.toLowerCase(),
    );

    if (alreadyExists) {
      setFormError("Un groupe portant ce nom existe déjà dans cette démo.");
      return;
    }

    const newGroup: Group = {
      id: crypto.randomUUID(),
      name,
      description,
      privacy: groupPrivacy,
      createdAt: new Date().toISOString().slice(0, 10),
      projectCount: 0,
      members: [
        {
          id: crypto.randomUUID(),
          username: "Moi",
          role: "Administrateur",
          joinedAt: new Date().toISOString().slice(0, 10),
        },
      ],
    };

    setGroups((current) => [newGroup, ...current]);
    setSelectedGroupId(newGroup.id);
    setGroupName("");
    setGroupDescription("");
    setGroupPrivacy("Privé");
    setShowCreateForm(false);
  }

  function handleDeleteGroup(group: Group) {
    const confirmed = window.confirm(
      `Supprimer le groupe "${group.name}" de cette démonstration ?`,
    );

    if (!confirmed) return;

    setGroups((current) =>
      current.filter((item) => item.id !== group.id),
    );

    setSelectedGroupId(null);
  }

  if (selectedGroup) {
    return (
      <main className="groups-page">
        <button
          className="groups-back-button"
          onClick={() => setSelectedGroupId(null)}
          type="button"
        >
          <span aria-hidden="true">←</span> Retour aux groupes
        </button>

        <section className="group-workspace">
          <div className="group-workspace-header">
            <div className="group-workspace-identity">
              <div className="group-avatar group-avatar-large">
                {getInitials(selectedGroup.name)}
              </div>

              <div>
                <div className="group-eyebrow">ESPACE COLLABORATIF</div>
                <h1>{selectedGroup.name}</h1>
                <p>{selectedGroup.description || "Aucune description."}</p>
              </div>
            </div>

            <span
              className={`group-privacy ${
                selectedGroup.privacy === "Public" ? "is-public" : "is-private"
              }`}
            >
              {selectedGroup.privacy}
            </span>
          </div>

          <div className="group-stats">
            <div className="group-stat">
              <span>Membres</span>
              <strong>{selectedGroup.members.length}</strong>
            </div>
            <div className="group-stat">
              <span>Projets</span>
              <strong>{selectedGroup.projectCount}</strong>
            </div>
            <div className="group-stat">
              <span>Créé le</span>
              <strong>
                {new Date(selectedGroup.createdAt).toLocaleDateString("fr-FR")}
              </strong>
            </div>
          </div>

          <div className="group-workspace-grid">
            <section className="group-panel">
              <div className="group-panel-heading">
                <div>
                  <h2>Membres du groupe</h2>
                  <p>Les personnes présentes dans cet espace</p>
                </div>
                <span className="group-count">
                  {selectedGroup.members.length}
                </span>
              </div>

              <div className="group-member-list">
                {selectedGroup.members.map((member) => (
                  <div className="group-member" key={member.id}>
                    <div className="group-avatar">
                      {getInitials(member.username)}
                    </div>

                    <div className="group-member-info">
                      <strong>{member.username}</strong>
                      <span>
                        Depuis le{" "}
                        {new Date(member.joinedAt).toLocaleDateString("fr-FR")}
                      </span>
                    </div>

                    <span
                      className={`group-role ${
                        member.role === "Administrateur"
                          ? "role-admin"
                          : member.role === "Éditeur"
                            ? "role-editor"
                            : "role-reader"
                      }`}
                    >
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="group-panel">
              <div className="group-panel-heading">
                <div>
                  <h2>Espace de travail</h2>
                  <p>Les outils de votre groupe</p>
                </div>
              </div>

              <div className="group-tool-list">
                <div className="group-tool">
                  <span className="group-tool-icon">▦</span>
                  <div>
                    <strong>Projets partagés</strong>
                    <p>
                      {selectedGroup.projectCount} projet
                      {selectedGroup.projectCount > 1 ? "s" : ""} enregistré
                      {selectedGroup.projectCount > 1 ? "s" : ""}
                    </p>
                  </div>
                  <span className="group-tool-status">À développer</span>
                </div>

                <div className="group-tool">
                  <span className="group-tool-icon">⌕</span>
                  <div>
                    <strong>Fichiers</strong>
                    <p>Bibliothèque des ressources du groupe</p>
                  </div>
                  <span className="group-tool-status">À développer</span>
                </div>

                <div className="group-tool">
                  <span className="group-tool-icon">◷</span>
                  <div>
                    <strong>Historique</strong>
                    <p>Suivi des modifications et des activités</p>
                  </div>
                  <span className="group-tool-status">À développer</span>
                </div>
              </div>
            </section>
          </div>

          <div className="group-demo-notice">
            <strong>Version de démonstration</strong>
            <p>
              Les groupes et leurs membres sont enregistrés localement dans ce
              navigateur. Les invitations, les permissions réelles et les
              projets partagés ne sont pas encore connectés à un serveur.
            </p>
          </div>

          <button
            className="group-delete-button"
            onClick={() => handleDeleteGroup(selectedGroup)}
            type="button"
          >
            Supprimer ce groupe de la démo
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="groups-page">
      <header className="groups-header">
        <div>
          <div className="groups-eyebrow">CRÉER ENSEMBLE</div>
          <h1>Groupes</h1>
          <p>
            Retrouvez votre équipe et développez vos projets à plusieurs.
          </p>
        </div>

        <button
          className="groups-create-button"
          onClick={() => setShowCreateForm(true)}
          type="button"
        >
          <span aria-hidden="true">＋</span> Créer un groupe
        </button>
      </header>

      <div className="groups-tabs">
        <button
          className={activeTab === "groupes" ? "active" : ""}
          onClick={() => setActiveTab("groupes")}
          type="button"
        >
          Mes groupes
          <span>{groups.length}</span>
        </button>

        <button
          className={activeTab === "invitations" ? "active" : ""}
          onClick={() => setActiveTab("invitations")}
          type="button"
        >
          Invitations
          <span>0</span>
        </button>
      </div>

      {activeTab === "groupes" ? (
        <>
          <div className="groups-toolbar">
            <label className="groups-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Rechercher un groupe..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <span className="groups-total">
              {filteredGroups.length} groupe
              {filteredGroups.length > 1 ? "s" : ""}
            </span>
          </div>

          {filteredGroups.length > 0 ? (
            <div className="groups-grid">
              {filteredGroups.map((group) => (
                <button
                  className="group-card"
                  key={group.id}
                  onClick={() => setSelectedGroupId(group.id)}
                  type="button"
                >
                  <div className="group-card-top">
                    <div className="group-avatar group-avatar-large">
                      {getInitials(group.name)}
                    </div>
                    <span
                      className={`group-privacy ${
                        group.privacy === "Public"
                          ? "is-public"
                          : "is-private"
                      }`}
                    >
                      {group.privacy}
                    </span>
                  </div>

                  <div className="group-card-content">
                    <h2>{group.name}</h2>
                    <p>{group.description || "Aucune description."}</p>
                  </div>

                  <div className="group-card-footer">
                    <span>
                      <strong>{group.members.length}</strong> membre
                      {group.members.length > 1 ? "s" : ""}
                    </span>
                    <span>
                      <strong>{group.projectCount}</strong> projet
                      {group.projectCount > 1 ? "s" : ""}
                    </span>
                    <span className="group-card-arrow" aria-hidden="true">
                      →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="groups-empty">
              <div className="groups-empty-icon">⌕</div>
              <h2>Aucun groupe trouvé</h2>
              <p>Essaie avec un autre nom ou une autre recherche.</p>
            </div>
          )}
        </>
      ) : (
        <div className="groups-empty">
          <div className="groups-empty-icon">✉</div>
          <h2>Aucune invitation</h2>
          <p>
            Les invitations reçues apparaîtront ici lorsque le système sera
            connecté au backend.
          </p>
        </div>
      )}

      {showCreateForm && (
        <div
          className="group-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowCreateForm(false);
            }
          }}
        >
          <section
            aria-labelledby="create-group-title"
            aria-modal="true"
            className="group-modal"
            role="dialog"
          >
            <div className="group-modal-heading">
              <div>
                <span className="groups-eyebrow">NOUVEL ESPACE</span>
                <h2 id="create-group-title">Créer un groupe</h2>
                <p>Réunis ton équipe autour d'un projet commun.</p>
              </div>

              <button
                aria-label="Fermer"
                className="group-modal-close"
                onClick={() => setShowCreateForm(false)}
                type="button"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateGroup}>
              <label className="group-form-field">
                <span>Nom du groupe</span>
                <input
                  maxLength={40}
                  onChange={(event) => setGroupName(event.target.value)}
                  placeholder="Ex. Studio créatif"
                  required
                  value={groupName}
                />
              </label>

              <label className="group-form-field">
                <span>Description</span>
                <textarea
                  maxLength={250}
                  onChange={(event) =>
                    setGroupDescription(event.target.value)
                  }
                  placeholder="Présente l'objectif de ton groupe..."
                  rows={4}
                  value={groupDescription}
                />
              </label>

              <label className="group-form-field">
                <span>Confidentialité</span>
                <select
                  onChange={(event) =>
                    setGroupPrivacy(event.target.value as "Public" | "Privé")
                  }
                  value={groupPrivacy}
                >
                  <option value="Privé">Privé — accès sur invitation</option>
                  <option value="Public">Public — visible dans la démo</option>
                </select>
              </label>

              {formError && (
                <p className="group-form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="group-form-actions">
                <button
                  className="group-cancel-button"
                  onClick={() => setShowCreateForm(false)}
                  type="button"
                >
                  Annuler
                </button>
                <button className="groups-create-button" type="submit">
                  Créer le groupe
                </button>
              </div>
            </form>

            <p className="group-form-footnote">
              En mode démo, le groupe est enregistré uniquement dans ce
              navigateur.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
