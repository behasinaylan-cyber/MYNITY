import {
  Bell,
  Compass,
  FolderKanban,
  Home,
  Users,
  UserRound,
  Plus,
  Search
} from "lucide-react";

import {
  NavLink,
  Outlet
} from "react-router-dom";

const navigationItems = [
  {
    label: "Accueil",
    path: "/",
    icon: Home
  },
  {
    label: "Visionner",
    path: "/visionner",
    icon: Compass
  },
  {
    label: "Création",
    path: "/creation",
    icon: FolderKanban
  },
  {
    label: "Groupes",
    path: "/groupes",
    icon: Users
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: Bell
  },
  {
    label: "Mon profil",
    path: "/profil",
    icon: UserRound
  }
];

export default function MainLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <div className="brand-icon">M</div>

          <div>
            <span className="brand-name">MYNITY</span>
            <span className="brand-caption">
              Create together
            </span>
          </div>
        </NavLink>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU PRINCIPAL</p>

          <nav className="navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `navigation-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon">
              <Plus size={18} />
            </div>

            <p className="tip-title">
              Une idée en tête ?
            </p>

            <p className="tip-description">
              Commence un nouveau projet et donne vie à tes idées.
            </p>

            <NavLink to="/creation" className="tip-link">
              Créer un projet
            </NavLink>
          </div>

          <p className="sidebar-version">
            MYNITY · Version 0.1.0
          </p>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Rechercher sur MYNITY..."
              aria-label="Rechercher sur MYNITY"
            />
          </div>

          <div className="topbar-actions">
            <span className="online-indicator">
              Interface de développement
            </span>

            <NavLink
              to="/notifications"
              className="topbar-icon"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </NavLink>

            <NavLink
              to="/profil"
              className="avatar-placeholder"
              aria-label="Mon profil"
            >
              M
            </NavLink>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}