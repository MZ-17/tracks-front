export interface Departement {
  id: number;
  code: string;
  nom: string;
  description: string;
  chef_departement: string;
  email: string;
  telephone: string;
}

export interface Filiere {
  id: number;
  code: string;
  nom: string;
  niveau: string;
  duree: number;
  departement_id: number;
  description: string;
}
