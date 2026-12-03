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
      end
      className={({ isActive }) =>
        `
          flex flex-col items-center justify-center
          gap-1 min-w-0 w-full h-full
          rounded-t-lg p-1
          transition-colors

          md:flex-row md:justify-start
          md:gap-3 md:h-auto md:px-3 md:py-3
          md:rounded-l-lg md:rounded-r-none

          ${
            isActive
              ? "text-text-primary bg-background"
              : "text-text-accent hover:bg-background/50"
          }
        `
      }
    >
      <span className="shrink-0 flex items-center justify-center">{icon}</span>

      <span className="truncate text-[10px] font-semibold md:text-sm">
        {text}
      </span>
    </NavLink>
  );
};
