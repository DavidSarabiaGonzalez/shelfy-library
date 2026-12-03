import { NavLink } from "react-router-dom";

interface filter {
  name: string;
  to: string;
}

interface FiltersNavProps {
  filters: filter[];
}

function FiltersNav({ filters }: FiltersNavProps) {
  return (
    <nav className="flex h-11 gap-6 mt-4 items-center border-b border-b-border">
      {filters.map((filter) => (
        <NavLink
          key={filter.to}
          to={filter.to}
          end
          className={({ isActive }) =>
            `h-full flex items-center border-b-2 transition-colors ${
              isActive
                ? "border-primary text-primary font-bold"
                : "border-transparent text-text-secondary hover:text-primary"
            }`
          }
        >
          {filter.name}
        </NavLink>
      ))}
    </nav>
  );
}

export default FiltersNav;
