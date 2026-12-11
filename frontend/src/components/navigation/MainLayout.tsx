
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  Compass,
  PlusSquare,
  UserRound,
  UserPlus,
  Users,
  Bell,
  Radio,
  MessageCircle,
} from "lucide-react";

const navigationItems = [
  {
    label: "Accueil",
    path: "/",
    icon: Home,
  },
  {
    label: "Visionner",
    path: "/visionner",
    icon: Compass,
  },
  {
    label: "Création",
    path: "/creation",
    icon: PlusSquare,
  },
  {
    label: "Groupes",
    path: "/groupes",
    icon: Users,
  },
  {
    label: "Chaînes",
    path: "/chaines",
    icon: Radio,
  },
  {
    label: "Messagerie",
    path: "/messagerie",
    icon: MessageCircle,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
  {
  label: "Créer un compte",
  path: "/inscription",
  icon: UserPlus,
},
  {
    label: "Mon compte",
    path: "/profil",
    icon: UserRound,
  },
];

export default function MainLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-symbol">M</span>
          <span>MYNITY</span>
        </div>

        <nav className="sidebar-navigation">
          <span className="navigation-label">MENU PRINCIPAL</span>

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `navigation-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-footer-dot" />
          <span>MYNITY — Espace créatif</span>
        </div>
      </aside>

      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}
