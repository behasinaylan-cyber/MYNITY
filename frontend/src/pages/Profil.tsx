
import { useState, type FormEvent } from "react";
import ProfileHeader, {
  type UserProfile,
} from "../components/profil/ProfileHeader";

const initialProfile: UserProfile = {
  username: "martin",
  displayName: "Martin",
  bio: "Créateur et passionné de projets numériques.",
  location: "Belgique",
  followers: 128,
  following: 84,
  posts: 12,
};

export default function Profil() {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState(initialProfile);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setProfile(form);
    setIsEditing(false);
  }

  function openEditor() {
    setForm(profile);
    setIsEditing(true);
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">ESPACE PERSONNEL</span>
          <h1>Mon compte</h1>
          <p>Gère ton profil et découvre ton activité.</p>
        </div>
      </div>

      <ProfileHeader
        profile={profile}
        onEdit={openEditor}
      />

      {isEditing && (
        <div className="profile-edit-card">
          <h2>Modifier mon profil</h2>

          <form onSubmit={handleSubmit}>
            <label>
              Nom affiché
              <input
                value={form.displayName}
                onChange={(event) =>
                  setForm({ ...form, displayName: event.target.value })
                }
                required
                maxLength={40}
              />
            </label>

            <label>
              Pseudo
              <input
                value={form.username}
                onChange={(event) =>
                  setForm({
                    ...form,
                    username: event.target.value
                      .replace(/[^a-zA-Z0-9_]/g, "")
                      .toLowerCase(),
                  })
                }
                required
                minLength={3}
                maxLength={20}
              />
            </label>

            <label>
              Description
              <textarea
                value={form.bio}
                onChange={(event) =>
                  setForm({ ...form, bio: event.target.value })
                }
                maxLength={160}
                rows={4}
              />
            </label>

            <label>
              Localisation
              <input
                value={form.location}
                onChange={(event) =>
                  setForm({ ...form, location: event.target.value })
                }
                maxLength={60}
              />
            </label>

            <div className="profile-edit-actions">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setIsEditing(false)}
              >
                Annuler
              </button>

              <button type="submit" className="button button-primary">
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      <section className="profile-content-section">
        <div className="section-heading">
          <h2>Mon activité</h2>
          <span>Publications et créations</span>
        </div>

        <div className="profile-empty-state">
          <h3>Ton espace de création</h3>
          <p>
            Tes publications et tes projets apparaîtront ici
            au fur et à mesure de ton activité.
          </p>
        </div>
      </section>
    </div>
  );
}
