
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "./components/navigation/MainLayout";

import Inscription from "./pages/Inscription";
import Accueil from "./pages/Accueil";
import Visionner from "./pages/Visionner";
import Creation from "./pages/Creation";
import Profil from "./pages/Profil";
import Groupes from "./pages/Groupes";
import Chaines from "./pages/Chaines";
import Notifications from "./pages/Notifications";
import Messagerie from "./pages/Messagerie";

export default function App() {
  return (
    <Routes>
      <Route path="/inscription" element={<Inscription />} />
      <Route path="/messagerie" element={<Messagerie />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/visionner" element={<Visionner />} />
        <Route path="/creation" element={<Creation />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/groupes" element={<Groupes />} />
        <Route path="/chaines" element={<Chaines />} />
        <Route path="/notifications" element={<Notifications />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
