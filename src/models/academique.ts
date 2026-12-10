export interface Departement {
    id_departement: number
    nom_departement: string
    description_departement: string | null
    sigle_departement: string | null
    logo_departement: string | null
    filieres_count?: number // renvoyé par l'API (withCount)
    created_at: string
}

export interface Filiere {
    code_filiere: string
    id_departement?: number // renvoyé par l'API
    departement?: Departement 
    nom_filiere: string
    description_filiere: string | null
    duree_filiere: number
    created_at: string | null
}

export interface annee_academique {
    id_annee: number
    libelle_annee_academique: string
    date_debut_annee_academique: Date
    date_fin_annee_academique: Date
    statut: string
    created_at: string
}

export interface classe {
    code_classe: string
    nb_etudiant: number
    id_niveau: number
    niveau?: niveau
    created_at: string
}

export interface ec {
    code_ec: string
    libelle_ec: string
    nbre_credits: number
    nbre_heure: number
    description_ec: string | null
    heure_tp: Date
    heure_td: Date
    heure_tcm: Date
    code_ue: string
    code_filiere: string
    created_at: string
}

export interface edt {
    id_edt: number
    date_debut: Date
    date_fin: Date
    statut: string
    created_at: string
}

export interface enseigner {
    id_user: number
    code_ec: string
    type_cours: string
    vol_attribue: number
    created_at: string
}

export interface evenement {
    id_eve: number
    libelle_eve: string
    date_debut: Date
    date_fin: Date
    code_filiere: string
    id_niveau: number
    created_at: string
}

export interface filiere_niveau {
    code_filiere: string
    id_niveau: number
    created_at: string
}

export interface inscription {
    date_inscription: Date
    statut_inscription: string
    id_user: number
    code_classe: string
    id_annee: number
    created_at: string
}

export interface niveau {
    id_niveau: number
    libelle_niveau: string
    filieres?: Filiere[] 
    created_at: string
}

export interface notification {
    id_notif: number
    description: string
    motif: string
    date: Date
    heure: Date
    id_eve: number
    created_at: string
}

export interface notification_user {
    id_notif: number
    id_user: number
    created_at: string
}

export interface permission {
    id_permission: number
    libelle_permission: string
    created_at: string
}

export interface role {
    id_role: number
    libelle: string
    created_at: string
}

export interface role_permission {
    id_role: number
    id_permission: number
    created_at: string
}

export interface salle {
    id_salle: number
    libelle_salle: string
    nbre_place: number
    batiment: string
    created_at: string
}

export interface seance {
    id_seance: number
    date: Date
    libelle_seance: string
    statut: string
    id_edt: number
    id_tranche: number
    id_salle: number
    id_user: number
    code_ec: string
    created_at: string
}

export interface semestre {
    id_sem: number
    nbre_sem: number
    id_annee: number
    created_at: string
}

export interface tranche {
    id_tranche: number
    heure_debut: Date
    heure_fin: Date
    libelle_tranche: string
    duree_tranche: number
    created_at: string
}

export interface ue {
    code_ue: string
    libelle_ue: string
    nbre_credit: number
    type_ue: string
    code_filiere: string
    created_at: string
}

export interface users {
    id_user: number
    name_user: string
    last_name_user: string
    email: string
    matricule: string
    phone_number: number
    date_of_birth: Date
    sexe: CharacterData
    email_verified_at: string
    password: string
    remember_token: string
    id_departement: number
    created_at: string
}

export interface users_role {
    id_role: number
    id_user: number
    created_at: string
}

export function formatDate(iso: string): string {
    const d = new Date(iso)
    return Number.isNaN(d.getTime())
        ? iso
        : d.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short', year: 'numeric'
        })
}