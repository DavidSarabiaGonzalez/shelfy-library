import {
  OpenBookIcon,
  HomeIcon,
  LoanIcon,
  UsersIcon,
  UserIcon,
} from "../assets/icons/Icons.tsx";
import Avatar from "../components/Avatar.tsx";
import LogoShelfy from "../components/LogoShelfy.tsx";

import { NavigationLink } from "../components/NavigationLink";

export default function SideBar() {
  return (
    <>
      <aside
        className="
        fixed inset-x-0 bottom-0 z-50
        flex flex-row
        h-16 w-full
        bg-sidebar text-text-accent
        border-t border-[#5A4636]
        overflow-scroll

        md:inset-y-0 md:right-auto
        md:h-screen md:w-50
        md:flex-col
        md:border-t-0
        md:pl-4 md:py-8
        md:gap-2
        md:overflow-hidden
      "
      >
        <LogoShelfy className="hidden md:flex self-start "></LogoShelfy>

        <nav className="flex flex-row md:flex-col w-full h-full max-h-full gap-3">
          <NavigationLink
            to="/"
            icon={<HomeIcon className="size-5" />}
            text="Resumen"
          />

          <NavigationLink
            to="/books"
            icon={<OpenBookIcon className="size-5" />}
            text="Libros"
          />

          <NavigationLink
            to="/loans"
            icon={<LoanIcon className="size-5" />}
            text="Prestamos"
          />

          <NavigationLink
            to="/authors"
            icon={<UserIcon className="size-5" />}
            text="Usuarios"
          />

          <NavigationLink
            to="/users"
            icon={<UsersIcon className="size-5" />}
            text="Informes"
          />
        </nav>
        <footer className="hidden md:block">
          <Avatar />
        </footer>
      </aside>
    </>
  );
}
