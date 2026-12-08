
import {
  FolderOpen,
  Pencil,
  Trash2,
  Lock,
  Globe,
} from "lucide-react";

import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export type ProjectStatus =
  | "Brouillon"
  | "En cours"
  | "Terminé"
  | "Publié"
  | "Archivé";

export type Project = {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  visibility: "Privé" | "Public";
  createdAt: string;
  updatedAt: string;
};

type ProjectCardProps = {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
};

const statusVariant = {
  Brouillon: "default",
  "En cours": "purple",
  Terminé: "success",
  Publié: "success",
  Archivé: "warning",
} as const;

export function ProjectCard({
  project,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  return (
    <Card padding="md" className="project-card">
      <div className="project-card__top">
        <div className="project-card__icon">
          <FolderOpen size={22} />
        </div>

        <Badge variant={statusVariant[project.status]}>
          {project.status}
        </Badge>
      </div>

      <div className="project-card__content">
        <h3>{project.title}</h3>
        <p>
          {project.description || "Aucune description pour le moment."}
        </p>
      </div>

      <div className="project-card__metadata">
        <span>
          {project.visibility === "Privé" ? (
            <Lock size={14} />
          ) : (
            <Globe size={14} />
          )}
          {project.visibility}
        </span>

        <span>
          Modifié le {project.updatedAt}
        </span>
      </div>

      <div className="project-card__actions">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onEdit(project)}
        >
          <Pencil size={15} />
          Modifier
        </Button>

        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(project.id)}
          aria-label={`Supprimer le projet ${project.title}`}
        >
          <Trash2 size={15} />
        </Button>
      </div>
    </Card>
  );
}
