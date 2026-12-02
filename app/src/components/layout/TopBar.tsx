import Avatar from "../ui/Avatar";
import LogoShelfy from "../ui/LogoShelfy";

function TopBar() {
  return (
    <header className="[grid-area:topbar] bg-sidebar py-3 px-5 h-16 flex flex-row justify-between items-center w-full z-1000000 fixed top-0 md:hidden">
      <LogoShelfy />
      <Avatar />
    </header>
  );
}

export default TopBar;
