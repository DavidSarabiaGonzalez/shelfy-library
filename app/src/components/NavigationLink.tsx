import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface NavigationLinkProps {
  to: string;
  icon: ReactNode;
  text: string;
}

export const NavigationLink = ({ to, icon, text }: NavigationLinkProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${isActive ? "text-text-primary bg-background" : "text-text-accent"}
        flex items-end justify-center lg:justify-start flex-col md:items-center 
        p-2 md:gap-2 lg:px-4 lg:py-3
        rounded-t-md md:rounded-l-md md:rounded-t-none
        lg:ml-2 aspect-square md:aspect-auto w-full h-full  md:h-7
        hover:scale-105 hover:transition`
      }
    >
      <div className="flex flex-col items-center justify-center gap-3 md:justify-start w-full h-full shrink-0 md:flex-row">
        <picture className="shrink-0">{icon}</picture>

        <h2 className="text-xs sm:hidden font-semibold md:block lg:text-lg">
          {text}
        </h2>
      </div>
    </NavLink>
  );
};
