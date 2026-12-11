
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

type RegisterData = {
  email: string;
  username: string;
  password: string;
  birth_date: string;
};

export default function Inscription() {
  const [form, setForm] = useState<RegisterData>({
    email: "",
    username: "",
    password: "",
    birth_date: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Impossible de créer le compte.");
        return;
      }

      setMessage("Ton compte MYNITY a été créé avec succès !");
      setForm({
        email: "",
        username: "",
        password: "",
        birth_date: "",
      });
    } catch {
      setMessage("Impossible de contacter le serveur MYNITY.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container">
      <section className="section-block">
        <p className="eyebrow">REJOINDRE MYNITY</p>
        <h1>Créer un compte</h1>
        <p>Rejoins la communauté et commence à créer.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Adresse email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
          />

          <label htmlFor="username">Pseudo</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            minLength={3}
            maxLength={24}
            pattern="[A-Za-z0-9_]+"
            required
            value={form.username}
            onChange={(event) =>
              setForm({ ...form, username: event.target.value })
            }
          />

          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />

          <label htmlFor="birth_date">Date de naissance</label>
          <input
            id="birth_date"
            type="date"
            autoComplete="bday"
            required
            value={form.birth_date}
            onChange={(event) =>
              setForm({ ...form, birth_date: event.target.value })
            }
          />

          <button type="submit" disabled={loading}>
            <UserPlus size={18} />
            {loading ? "Création..." : "Créer mon compte"}
          </button>

          {message && <p role="status">{message}</p>}
        </form>

        <p>
          Déjà inscrit ? <Link to="/">Retour à l'accueil</Link>
        </p>
      </section>
    </main>
  );
}
