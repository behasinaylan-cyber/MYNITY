
import { useEffect, useState } from "react";
import { ArrowRight, FolderPlus, Users, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { checkApiConnection } from "../services/api";

type ApiStatus = "loading" | "connected" | "error";

export default function Accueil() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("loading");

  useEffect(() => {
    checkApiConnection()
      .then(() => setApiStatus("connected"))
      .catch(() => setApiStatus("error"));
  }, []);

  return (
    <div className="page-container">
      <section className="welcome-section">
        <div>
          <p className="eyebrow">BIENVENUE SUR MYNITY</p>

          <h1>
            Les grandes idées
            <br />
            <span>se créent ensemble.</span>
          </h1>

          <p className="welcome-description">
            Découvre, imagine et construis des projets
            avec d'autres créateurs.
          </p>

          <div className="welcome-actions">
            <Link to="/creation" className="button-primary">
              <FolderPlus size={18} />
              Commencer un projet
            </Link>

            <Link to="/visionner" className="button-secondary">
              Découvrir MYNITY
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="welcome-decoration">
          <div className="decoration-circle circle-one" />
          <div className="decoration-circle circle-two" />
          <div className="decoration-center">M</div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TON ESPACE</p>
            <h2>Par où commencer ?</h2>
          </div>
        </div>

        <div className="quick-grid">
          <Link to="/visionner" className="quick-card">
            <div className="quick-icon">
              <Compass size={22} />
            </div>

            <h3>Découvrir</h3>

            <p>
              Explore les contenus et les créations de la communauté.
            </p>

            <span className="quick-arrow">
              <ArrowRight size={18} />
            </span>
          </Link>

          <Link to="/creation" className="quick-card">
            <div className="quick-icon">
              <FolderPlus size={22} />
            </div>

            <h3>Créer</h3>

            <p>
              Prépare tes projets personnels et tes futures créations.
            </p>

            <span className="quick-arrow">
              <ArrowRight size={18} />
            </span>
          </Link>

          <Link to="/groupes" className="quick-card">
            <div className="quick-icon">
              <Users size={22} />
            </div>

            <h3>Collaborer</h3>

            <p>
              Retrouve ton espace de travail collectif.
            </p>

            <span className="quick-arrow">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>
      </section>

      <section className="notice-panel">
        <div className="notice-indicator" />

        <div>
          <h3>MYNITY est en construction</h3>
          <p>
            Les fondations de la plateforme sont en cours de développement.
            Les fonctionnalités seront ajoutées progressivement.
          </p>
        </div>
      </section>

      <section className="notice-panel">
        <div className="notice-indicator" />

        <div>
          <h3>Connexion au serveur</h3>

          {apiStatus === "loading" && (
            <p>Vérification de la connexion...</p>
          )}

          {apiStatus === "connected" && (
            <p>Serveur MYNITY connecté avec succès !</p>
          )}

          {apiStatus === "error" && (
            <p>Impossible de joindre le serveur MYNITY.</p>
          )}
        </div>
      </section>
    </div>
  );
}
