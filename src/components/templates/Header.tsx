import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, NavLink } from "react-router-dom";

type MenuLink = { label: string; to: string };
type MenuItem = MenuLink | "divider";

interface Menu {
  titre: string;
  items: MenuItem[];
}

const MENUS: Menu[] = [
  {
    titre: "Administration",
    items: [
      { label: "Departement", to: "/departements/index" },
      { label: "Filiere", to: "/filieres/index" },
      { label: "Niveau", to: "/niveaux/index" },
      { label: "Utilisateurs", to: "/users" },
      "divider",
      { label: "Classe", to: "/classes/index" },
    ],
  },
  {
    titre: "Utilisateurs",
    items: [
      { label: "Etudiants", to: "/etudiants/index" },
      { label: "Enseignants", to: "/enseignants/index" },
      "divider",
      { label: "Responsable academique", to: "/responsables/index" },
      { label: "Parents", to: "/parents/index" },
      { label: "Roles et permissions", to: "/roles" },
    ],
  },
  {
    titre: "Annee",
    items: [
      { label: "Annee academique", to: "#" },
      "divider",
      { label: "Semestre", to: "#" },
    ],
  },
  {
    titre: "Cours",
    items: [
      { label: "UE", to: "#" },
      { label: "affectation", to: "#" },
      "divider",
      { label: "EC", to: "#" },
    ],
  },
  {
    titre: "Emploie de temps",
    items: [
      { label: "Tranche horaire", to: "#" },
      { label: "salle", to: "#" },
      "divider",
      { label: "Seance", to: "#" },
      { label: "EDT", to: "#" },
    ],
  },
  {
    titre: "Evenements",
    items: [
      { label: "Evenement", to: "#" },
      "divider",
      { label: "Notification", to: "#" },
      { label: "Seance", to: "#" },
      { label: "EDT", to: "#" },
    ],
  },
];

// Petite flèche pleine, comme celle de Bootstrap
function Caret() {
  return (
    <span className="ml-1 inline-block border-x-[0.3em] border-t-[0.3em] border-x-transparent align-[0.15em]" />
  );
}

interface DropdownMenuProps {
  titre: string;
  items: MenuItem[];
  ouvert: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

function DropdownMenu({ titre, items, ouvert, onToggle, onNavigate }: DropdownMenuProps) {
  return (
    <li className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={ouvert}
        className="flex w-full items-center px-2 py-2 text-black/65 hover:text-black/80 lg:w-auto"
      >
        {titre}
        <Caret />
      </button>

      {ouvert && (
        <ul className="z-20 mt-0.5 min-w-40 rounded-md border border-black/15 bg-white py-2 lg:absolute lg:left-0">
          {items.map((item, index) =>
            item === "divider" ? (
              <li key={`divider-${index}`}>
                <hr className="my-2 border-black/15" />
              </li>
            ) : (
              <li key={item.label + index}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className="block px-4 py-1 text-black/90 hover:bg-[#e9ecef]"
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      )}
    </li>
  );
}

interface HeaderProps {
  onSearch?: (texte: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [recherche, setRecherche] = useState<string>("");
  const [menuOuvert, setMenuOuvert] = useState<string | null>(null);
  const [mobileOuvert, setMobileOuvert] = useState<boolean>(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOuvert(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const fermerTout = (): void => {
    setMenuOuvert(null);
    setMobileOuvert(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (onSearch) onSearch(recherche);
  };

  return (
    <nav ref={navRef} className="bg-[#f8f9fa] py-2">
      <div className="flex flex-wrap items-center justify-between px-3 lg:flex-nowrap">
        <Link to="/" onClick={fermerTout} className="mr-4 py-1 text-xl text-black/90">
          TrackS
        </Link>

        <button
          type="button"
          onClick={() => setMobileOuvert(!mobileOuvert)}
          aria-expanded={mobileOuvert}
          aria-label="Toggle navigation"
          className="rounded-md border border-black/15 px-2.5 py-1 text-black/65 lg:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className={`${mobileOuvert ? "block" : "hidden"} w-full lg:flex lg:flex-1 lg:items-center lg:justify-between`}>
          <ul className="flex flex-col lg:flex-row lg:items-center">
            <li>
              <NavLink
                to="/"
                end
                onClick={fermerTout}
                className={({ isActive }) =>
                  `block px-2 py-2 ${isActive ? "text-black/90" : "text-black/65 hover:text-black/80"}`
                }
              >
                Home
              </NavLink>
            </li>

            {MENUS.map((menu) => (
              <DropdownMenu
                key={menu.titre}
                titre={menu.titre}
                items={menu.items}
                ouvert={menuOuvert === menu.titre}
                onToggle={() => setMenuOuvert(menuOuvert === menu.titre ? null : menu.titre)}
                onNavigate={fermerTout}
              />
            ))}
          </ul>

          <form role="search" onSubmit={handleSubmit} className="my-2 flex gap-2 lg:my-0">
            <input
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={recherche}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setRecherche(e.target.value)}
              className="w-full rounded-md border border-[#dee2e6] bg-white px-3 py-1.5 outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-500/25 lg:w-48"
            />
            <button
              type="submit"
              className="rounded-md border border-[#198754] px-3 py-1.5 text-[#198754] hover:bg-[#198754] hover:text-white"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
