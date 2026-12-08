import { Bell } from "lucide-react";

export default function Notifications() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACTUALITÉS</p>
          <h1>Notifications</h1>
          <p>
            Retrouve les événements liés à ton activité.
          </p>
        </div>

        <div className="heading-icon">
          <Bell size={24} />
        </div>
      </div>

      <div className="empty-state">
        <div className="empty-icon">
          <Bell size={28} />
        </div>

        <h2>Aucune notification pour le moment</h2>

        <p>
          Le système de notifications sera connecté
          aux comptes et aux activités de MYNITY.
        </p>
      </div>
    </div>
  );
}