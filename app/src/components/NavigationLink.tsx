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
        `${isActive ? "text-text-primary bg-background hover:scale-105 hover:bg-blue-300/80 hover:transition" : "text-surface-secondary hover:bg-gray-300/70 hover:scale-105 hover:transition"}  flex items-center gap-2 px-4 py-3 rounded-md md:rounded-l-md lg:ml-2`
      }
    >
      {({ isActive }) => (
        <div className=" items-center flex gap-3 justify-start">
          <picture
            className={`${isActive ? "text-text-primary" : "text-text-accent"} size-4 shrink-0 `}
          >
            {icon}
          </picture>

          <h2 className="font-semibold text-sm lg:text-lg text-text-accent hidden md:block">
            {text}
          </h2>
        </div>
      )}
    </NavLink>
  );
};
