
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  MessageCircle,
  Heart,
  UserPlus,
  Users,
  Folder,
  AtSign,
  Trash2,
} from "lucide-react";

type NotificationType =
  | "like"
  | "comment"
  | "follow"
  | "group"
  | "project"
  | "mention";

type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

const STORAGE_KEY = "mynity-demo-notifications";

const initialNotifications: AppNotification[] = [
  {
    id: "notification-1",
    type: "group",
    title: "Invitation à rejoindre un groupe",
    message: "Studio créatif t'a invité à rejoindre son espace.",
    date: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    read: false,
  },
  {
    id: "notification-2",
    type: "like",
    title: "Nouveau J'aime",
    message: "Alex a aimé ta publication.",
    date: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: false,
  },
  {
    id: "notification-3",
    type: "comment",
    title: "Nouveau commentaire",
    message: "Camille a commenté ta dernière publication.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    read: true,
  },
  {
    id: "notification-4",
    type: "follow",
    title: "Nouvel abonné",
    message: "Noah a commencé à te suivre.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
  },
  {
    id: "notification-5",
    type: "project",
    title: "Activité sur un projet",
    message: "Une modification a été apportée à un projet partagé.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    read: false,
  },
  {
    id: "notification-6",
    type: "mention",
    title: "Tu as été mentionné",
    message: "Léa t'a mentionné dans une discussion.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    read: true,
  },
];

type Filter = "Toutes" | "Non lues" | "Lues";

function getStoredNotifications(): AppNotification[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return initialNotifications;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return initialNotifications;
    }

    return parsed as AppNotification[];
  } catch {
    return initialNotifications;
  }
}

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case "like":
      return <Heart size={19} />;
    case "comment":
      return <MessageCircle size={19} />;
    case "follow":
      return <UserPlus size={19} />;
    case "group":
      return <Users size={19} />;
    case "project":
      return <Folder size={19} />;
    case "mention":
      return <AtSign size={19} />;
  }
}

function formatDate(date: string) {
  const notificationDate = new Date(date);

  if (Number.isNaN(notificationDate.getTime())) {
    return "Date inconnue";
  }

  const difference = Date.now() - notificationDate.getTime();
  const minutes = Math.floor(difference / 60000);
  const hours = Math.floor(difference / 3600000);
  const days = Math.floor(difference / 86400000);

  if (minutes < 1) return "À l'instant";
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours} h`;
  if (days < 7) return `Il y a ${days} j`;

  return notificationDate.toLocaleDateString("fr-FR");
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>(
    getStoredNotifications,
  );
  const [filter, setFilter] = useState<Filter>("Toutes");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );

  const filteredNotifications = useMemo(() => {
    if (filter === "Non lues") {
      return notifications.filter((notification) => !notification.read);
    }

    if (filter === "Lues") {
      return notifications.filter((notification) => notification.read);
    }

    return notifications;
  }, [notifications, filter]);

  function markAsRead(id: string) {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification,
      ),
    );
  }

  function markAllAsRead() {
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, read: true })),
    );
  }

  function deleteNotification(id: string) {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id),
    );
  }

  function clearAll() {
    setNotifications([]);
  }

  function restoreDemoNotifications() {
    setNotifications(initialNotifications);
  }

  return (
    <main className="page-container notifications-page">
      <header className="page-header notifications-header">
        <div>
          <span className="page-eyebrow">TON ESPACE PERSONNEL</span>
          <h1>Notifications</h1>
          <p>Retrouve ici les dernières activités de ton réseau.</p>
        </div>

        <div className="notifications-header-icon">
          <Bell size={25} />
          {unreadCount > 0 && (
            <span className="notification-counter">{unreadCount}</span>
          )}
        </div>
      </header>

      <section className="notifications-summary">
        <div>
          <span className="notifications-summary-label">Non lues</span>
          <strong>{unreadCount}</strong>
        </div>

        <div>
          <span className="notifications-summary-label">Total</span>
          <strong>{notifications.length}</strong>
        </div>

        <div className="notifications-summary-action">
          <button
            className="button button-secondary"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={16} />
            Tout marquer comme lu
          </button>
        </div>
      </section>

      <section className="notifications-content">
        <div className="notifications-toolbar">
          <div className="notifications-filters">
            {(["Toutes", "Non lues", "Lues"] as Filter[]).map((item) => (
              <button
                key={item}
                className={`notification-filter ${
                  filter === item ? "active" : ""
                }`}
                onClick={() => setFilter(item)}
              >
                {item}
                {item === "Non lues" && unreadCount > 0 && (
                  <span>{unreadCount}</span>
                )}
              </button>
            ))}
          </div>

          {notifications.length > 0 && (
            <button
              className="notification-clear-button"
              onClick={clearAll}
            >
              <Trash2 size={15} />
              Tout effacer
            </button>
          )}
        </div>

        <div className="notifications-list">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <article
                key={notification.id}
                className={`notification-item ${
                  notification.read ? "is-read" : "is-unread"
                }`}
              >
                <div className={`notification-type-icon type-${notification.type}`}>
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="notification-body">
                  <div className="notification-title-row">
                    <h3>{notification.title}</h3>
                    {!notification.read && (
                      <span className="notification-unread-dot" />
                    )}
                  </div>

                  <p>{notification.message}</p>
                  <span className="notification-date">
                    {formatDate(notification.date)}
                  </span>
                </div>

                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      className="notification-action-button"
                      onClick={() => markAsRead(notification.id)}
                      aria-label="Marquer comme lu"
                      title="Marquer comme lu"
                    >
                      <Check size={17} />
                    </button>
                  )}

                  <button
                    className="notification-action-button delete"
                    onClick={() => deleteNotification(notification.id)}
                    aria-label="Supprimer la notification"
                    title="Supprimer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="notifications-empty">
              <div className="notifications-empty-icon">
                <Bell size={27} />
              </div>

              <h2>
                {notifications.length === 0
                  ? "Aucune notification"
                  : "Tout est à jour"}
              </h2>

              <p>
                {notifications.length === 0
                  ? "Tes prochaines activités apparaîtront ici."
                  : "Il n'y a aucune notification dans cette catégorie."}
              </p>

              {notifications.length === 0 && (
                <button
                  className="button button-secondary"
                  onClick={restoreDemoNotifications}
                >
                  Restaurer les notifications de démonstration
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      <p className="demo-notice">
        Mode démonstration : ces notifications sont enregistrées uniquement
        dans ce navigateur.
      </p>
    </main>
  );
}
