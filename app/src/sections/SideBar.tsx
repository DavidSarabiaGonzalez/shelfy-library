import {
  OpenBookIcon,
  HomeIcon,
  LoanIcon,
  UsersIcon,
  UserIcon,
} from "../assets/icons/Icons.tsx";
import LogoShelfy from "../components/LogoShelfy.tsx";

import { NavigationLink } from "../components/NavigationLink";

export default function SideBar() {
  return (
    <>
      <aside className="fixed gap-2 h-full bg-sidebar [grid-area:sidebar] pl-4 py-8 text-text-accent hidden sm:w-20 sm:flex sm:flex-col  overflow-hidden">
        <LogoShelfy ></LogoShelfy>

        <nav>
          <NavigationLink to="/" icon={<HomeIcon />} text="Resumen" />

          <NavigationLink to="/books" icon={<OpenBookIcon />} text="Libros" />

          <NavigationLink to="/loans" icon={<LoanIcon />} text="Prestamos" />

          <NavigationLink to="/authors" icon={<UserIcon />} text="Usuarios" />

          <NavigationLink to="/users" icon={<UsersIcon />} text="Informes" />
        </nav>
        <footer className="flex flex-row mt-auto gap-3 p-4 border-t border-[#5A4636]">
          <img
            src="/src/assets/Placeholder_Avatar.webp"
            alt=""
            className="w-10 h-10 rounded-[10px]"
          />
          <div>
            <p>Nombre</p>
            <p>Rol</p>
          </div>
        </footer>
      </aside>
    </>
  );
}
