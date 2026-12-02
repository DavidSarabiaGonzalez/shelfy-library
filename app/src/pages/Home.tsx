import SideBar from "../sections/SideBar";
import { Outlet } from "react-router-dom";
import TopBar from "../sections/TopBar";

export default function Home() {
  return (
    <>
      <div className="min-h-screen zones-container">
        <TopBar />
        <SideBar />
        <main className="flex flex-col gap-6 justify-start [grid-area:main]  items-center  px-12 py-10  min-w-0 md:w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </>
  );
}
