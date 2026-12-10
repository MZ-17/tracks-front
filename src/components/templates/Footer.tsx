import { Link } from "react-router-dom";

const lien = "text-[#0d6efd] underline hover:text-[#0a58ca]";

export default function Footer() {
  const annee: number = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#f8f9fa] py-6">
      <div className="mx-auto max-w-[1320px] px-3">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <h5 className="mb-2 text-xl font-medium">Contact</h5>
            <ul>
              <li>Email: tracks@gmail.com</li>
              <li>Téléphone: +237 6 23 45 67 89</li>
              <li>Adresse: 123 Rue de Tracks, Paris, France</li>
            </ul>
          </div>

          <div>
            <h5 className="mb-2 text-xl font-medium">Quelques liens utiles</h5>
            <ul>
              <li><Link to="/" className={lien}>Accueil</Link></li>
              <li><Link to="#" className={lien}>A propos</Link></li>
              <li><Link to="#" className={lien}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-2 text-xl font-medium">Informations et politiques de confidentialité</h5>
            <p>&copy; {annee} TrackS. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
