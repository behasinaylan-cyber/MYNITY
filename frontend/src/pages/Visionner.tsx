
import { useMemo, useState } from "react";
import {
  Search,
  Sparkles,
  Image,
  Video,
  FileText,
} from "lucide-react";

import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { PostCard, type Post } from "../components/common/PostCard";

const demoPosts: Post[] = [
  {
    id: 1,
    author: "Martin",
    username: "martin",
    avatar: "M",
    date: "Aujourd'hui",
    description:
      "Je travaille sur un nouveau projet créatif. Hâte de vous montrer le résultat !",
    category: "Texte",
    likes: 24,
    comments: 5,
  },
  {
    id: 2,
    author: "Ylan",
    username: "ylan",
    avatar: "Y",
    date: "Il y a 2 heures",
    description:
      "Une nouvelle idée de création audiovisuelle. L'objectif : construire quelque chose ensemble.",
    category: "Image",
    likes: 38,
    comments: 9,
  },
  {
    id: 3,
    author: "MYNITY Studio",
    username: "mynitystudio",
    avatar: "M",
    date: "Hier",
    description:
      "Bienvenue dans l'espace de découverte de MYNITY. Ici, les idées deviennent des projets collectifs.",
    category: "Vidéo",
    likes: 52,
    comments: 12,
    collective: "MYNITY Studio",
  },
];

type Filter = "Tout" | "Texte" | "Image" | "Vidéo";

export default function Visionner() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("Tout");

  const filteredPosts = useMemo(() => {
    return demoPosts.filter((post) => {
      const matchesSearch =
        post.description.toLowerCase().includes(search.toLowerCase()) ||
        post.author.toLowerCase().includes(search.toLowerCase()) ||
        post.username.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "Tout" || post.category === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <main className="visionner-page">
      <header className="visionner-heading">
        <div>
          <Badge variant="purple">DÉCOUVERTE</Badge>
          <h1>Visionner</h1>
          <p>
            Découvre les créations, les idées et les projets
            de la communauté.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            setSearch("");
            setFilter("Tout");
          }}
        >
          Réinitialiser
        </Button>
      </header>

      <section className="visionner-search">
        <TextField
          label="Rechercher dans les publications"
          placeholder="Un créateur, une idée, un projet..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Search className="visionner-search__icon" size={20} />
      </section>

      <section className="visionner-intro">
        <div className="visionner-intro__icon">
          <Sparkles size={23} />
        </div>

        <div>
          <h2>Les idées prennent vie ensemble.</h2>
          <p>
            Découvre ce que la communauté imagine et construit.
          </p>
        </div>
      </section>

      <section className="visionner-filters">
        <div className="visionner-filters__title">
          <h2>Fil d'actualité</h2>
          <span>{filteredPosts.length} publication(s)</span>
        </div>

        <div className="visionner-filters__buttons">
          <Button
            size="sm"
            variant={filter === "Tout" ? "primary" : "secondary"}
            onClick={() => setFilter("Tout")}
          >
            Tout
          </Button>

          <Button
            size="sm"
            variant={filter === "Texte" ? "primary" : "secondary"}
            onClick={() => setFilter("Texte")}
          >
            <FileText size={15} />
            Texte
          </Button>

          <Button
            size="sm"
            variant={filter === "Image" ? "primary" : "secondary"}
            onClick={() => setFilter("Image")}
          >
            <Image size={15} />
            Images
          </Button>

          <Button
            size="sm"
            variant={filter === "Vidéo" ? "primary" : "secondary"}
            onClick={() => setFilter("Vidéo")}
          >
            <Video size={15} />
            Vidéos
          </Button>
        </div>
      </section>

      <section className="visionner-feed">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="visionner-empty">
            <Search size={30} />
            <h3>Aucune publication trouvée</h3>
            <p>
              Essaie un autre mot ou change le filtre.
            </p>
            <Button
              variant="secondary"
              onClick={() => {
                setSearch("");
                setFilter("Tout");
              }}
            >
              Effacer les filtres
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
