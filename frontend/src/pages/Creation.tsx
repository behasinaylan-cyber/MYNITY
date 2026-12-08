
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  FolderOpen,
  Search,
  X,
  Save,
} from "lucide-react";

import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { TextField } from "../components/ui/TextField";

import {
  ProjectCard,
  type Project,
  type ProjectStatus,
} from "../components/projects/ProjectCard";

const STORAGE_KEY = "mynity-demo-projects";

const initialProjects: Project[] = [
  {
    id: "demo-1",
    title: "Mon premier projet",
    description: "Un projet pour découvrir l'espace de création.",
    status: "En cours",
    visibility: "Privé",
    createdAt: "08/12/2026",
    updatedAt: "08/12/2026",
  },
  {
    id: "demo-2",
    title: "Projet audiovisuel",
    description: "Préparation d'une future création vidéo.",
    status: "Brouillon",
    visibility: "Privé",
    createdAt: "08/12/2026",
    updatedAt: "08/12/2026",
  },
];

const statuses: ProjectStatus[] = [
  "Brouillon",
  "En cours",
  "Terminé",
  "Publié",
  "Archivé",
];

type ProjectForm = {
  title: string;
  description: string;
  status: ProjectStatus;
  visibility: "Privé" | "Public";
};

const emptyForm: ProjectForm = {
  title: "",
  description: "",
  status: "Brouillon",
  visibility: "Privé",
};

function loadProjects(): Project[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed: unknown = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed as Project[];
      }
    }
  } catch {
    console.warn("Impossible de charger les projets de démonstration.");
  }

  return initialProjects;
}

function getToday(): string {
  return new Intl.DateTimeFormat("fr-FR").format(new Date());
}

export default function Creation() {
  const [projects, setProjects] = useState<Project[]>(loadProjects);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Tous");
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        selectedStatus === "Tous" ||
        project.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, selectedStatus]);

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setFormOpen(true);
  }

  function openEditForm(project: Project) {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      status: project.status,
      visibility: project.visibility,
    });
    setError("");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = form.title.trim();

    if (title.length < 2) {
      setError("Le titre doit contenir au moins 2 caractères.");
      return;
    }

    if (title.length > 80) {
      setError("Le titre ne peut pas dépasser 80 caractères.");
      return;
    }

    const description = form.description.trim();

    if (description.length > 500) {
      setError("La description ne peut pas dépasser 500 caractères.");
      return;
    }

    const today = getToday();

    if (editingId) {
      setProjects((current) =>
        current.map((project) =>
          project.id === editingId
            ? {
                ...project,
                ...form,
                title,
                description,
                updatedAt: today,
              }
            : project
        )
      );
    } else {
      const newProject: Project = {
        id: crypto.randomUUID(),
        ...form,
        title,
        description,
        createdAt: today,
        updatedAt: today,
      };

      setProjects((current) => [newProject, ...current]);
    }

    closeForm();
  }

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Veux-tu vraiment supprimer ce projet de démonstration ?"
    );

    if (!confirmed) return;

    setProjects((current) =>
      current.filter((project) => project.id !== id)
    );
  }

  return (
    <main className="creation-page">
      <header className="creation-heading">
        <div>
          <Badge variant="purple">ESPACE CRÉATIF</Badge>
          <h1>Création</h1>
          <p>
            Imagine, organise et fais évoluer tes projets.
          </p>
        </div>

        <Button onClick={openCreateForm}>
          <Plus size={18} />
          Nouveau projet
        </Button>
      </header>

      <section className="creation-overview">
        <div className="creation-overview__icon">
          <FolderOpen size={24} />
        </div>

        <div>
          <strong>{projects.length} projet(s)</strong>
          <p>Ton espace personnel de création.</p>
        </div>
      </section>

      {formOpen && (
        <section className="project-form-panel">
          <div className="project-form-panel__heading">
            <div>
              <h2>
                {editingId ? "Modifier le projet" : "Créer un projet"}
              </h2>
              <p>Renseigne les informations de ton projet.</p>
            </div>

            <button
              type="button"
              className="project-close"
              onClick={closeForm}
              aria-label="Fermer le formulaire"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="project-form">
            <TextField
              label="Titre du projet"
              placeholder="Exemple : Mon projet vidéo"
              value={form.title}
              maxLength={80}
              required
              onChange={(event) =>
                setForm({ ...form, title: event.target.value })
              }
            />

            <div className="ui-field">
              <label className="ui-field__label" htmlFor="project-description">
                Description
              </label>
              <textarea
                id="project-description"
                className="ui-field__input project-textarea"
                placeholder="Décris ton idée..."
                value={form.description}
                maxLength={500}
                rows={4}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
              />
              <span className="project-character-count">
                {form.description.length}/500 caractères
              </span>
            </div>

            <div className="project-form__row">
              <div className="ui-field">
                <label className="ui-field__label" htmlFor="project-status">
                  Statut
                </label>
                <select
                  id="project-status"
                  className="ui-field__input"
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target.value as ProjectStatus,
                    })
                  }
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ui-field">
                <label className="ui-field__label" htmlFor="project-visibility">
                  Confidentialité
                </label>
                <select
                  id="project-visibility"
                  className="ui-field__input"
                  value={form.visibility}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      visibility: event.target.value as "Privé" | "Public",
                    })
                  }
                >
                  <option value="Privé">Privé</option>
                  <option value="Public">Public</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="project-form__error" role="alert">
                {error}
              </p>
            )}

            <div className="project-form__actions">
              <Button type="button" variant="secondary" onClick={closeForm}>
                Annuler
              </Button>
              <Button type="submit">
                <Save size={16} />
                {editingId ? "Enregistrer" : "Créer le projet"}
              </Button>
            </div>
          </form>
        </section>
      )}

      <section className="creation-library">
        <div className="creation-library__heading">
          <div>
            <h2>Mes projets</h2>
            <p>Retrouve et organise tes créations.</p>
          </div>
        </div>

        <div className="creation-search">
          <TextField
            label="Rechercher un projet"
            placeholder="Nom ou description..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Search size={19} />
        </div>

        <div className="creation-filters">
          {["Tous", ...statuses].map((status) => (
            <Button
              key={status}
              size="sm"
              variant={selectedStatus === status ? "primary" : "secondary"}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </Button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="creation-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={openEditForm}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="creation-empty">
            <FolderOpen size={32} />
            <h3>Aucun projet trouvé</h3>
            <p>
              Essaie une autre recherche ou crée un nouveau projet.
            </p>
            <Button onClick={openCreateForm}>
              <Plus size={16} />
              Créer un projet
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
