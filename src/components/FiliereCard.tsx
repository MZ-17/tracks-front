import type { Filiere } from '../types';
import './Card.css';

interface FiliereCardProps {
  filiere: Filiere;
  nomDepartement?: string;
}

function FiliereCard({ filiere, nomDepartement }: FiliereCardProps) {
  return (
    <article className="card card-filiere">
      <header className="card-header">
        <span className="card-code">{filiere.code}</span>
        <h3 className="card-title">{filiere.nom}</h3>
      </header>
      <p className="card-description">{filiere.description}</p>
      <ul className="card-infos">
        <li><strong>Niveau :</strong> {filiere.niveau}</li>
        <li><strong>Durée :</strong> {filiere.duree} an{filiere.duree > 1 ? 's' : ''}</li>
        {nomDepartement && (
          <li><strong>Département :</strong> {nomDepartement}</li>
        )}
      </ul>
    </article>
  );
}

export default FiliereCard;
