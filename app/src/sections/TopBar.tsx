import Avatar from "../components/Avatar";
import LogoShelfy from "../components/LogoShelfy";

function TopBar() {
  return (
    <header className="[grid-area:topbar] bg-sidebar py-3 px-5 h-16 flex flex-row justify-between items-center w-full z-1000000 fixed top-0 md:hidden">
      <LogoShelfy className="" />
      <Avatar />
    </header>
  );
}

export default TopBar;
