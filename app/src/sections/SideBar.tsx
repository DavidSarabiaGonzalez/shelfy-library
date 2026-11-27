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
      <aside
        className="
        fixed bottom-0
        flex flex-row sm:flex-col justify-center items-center
        w-screen md:w-50
        h-18 md:h-screen
        gap-2
        overflow-hidden
        bg-sidebar
        p-4 py-8 md:pl-4
        text-text-accent
        [grid-area:sidebar]
        z-50
      "
      >
        <LogoShelfy className="hidden md:block"></LogoShelfy>

        <nav className="flex flex-row md:flex-col w-full min-h-full max-h-full gap-3">
          <NavigationLink to="/" icon={<HomeIcon />} text="Resumen" />

          <NavigationLink to="/books" icon={<OpenBookIcon />} text="Libros" />

          <NavigationLink to="/loans" icon={<LoanIcon />} text="Prestamos" />

          <NavigationLink to="/authors" icon={<UserIcon />} text="Usuarios" />

          <NavigationLink to="/users" icon={<UsersIcon />} text="Informes" />
        </nav>
        <footer className=" flex-row mt-auto gap-3 pt-4 md:p-4 border-t border-[#5A4636] hidden md:flex">
          <img
            src="/src/assets/Placeholder_Avatar.webp"
            alt=""
            className="w-full h-full md:w-7  md:h-7 aspect-square rounded-[10px]"
          />
          <div className="hidden md:flex flex-col">
            <p>Nombre</p>
            <p>Rol</p>
          </div>
        </footer>
      </aside>
    </>
  );
}
