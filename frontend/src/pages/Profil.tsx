import { UserRound } from "lucide-react";

export default function Profil() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ESPACE PERSONNEL</p>
          <h1>Mon profil</h1>
          <p>
            Ton identité et tes informations personnelles.
          </p>
        </div>

        <div className="heading-icon">
          <UserRound size={24} />
        </div>
      </div>

      <div className="empty-state">
        <div className="empty-icon">
          <UserRound size={28} />
        </div>

        <h2>Ton profil sera bientôt disponible</h2>

        <p>
          La gestion des comptes, des pseudos et des paramètres
          de confidentialité sera développée dans une prochaine étape.
        </p>
      </div>
    </div>
  );
}