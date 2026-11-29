import SideBar from "../sections/SideBar";
import { Outlet } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="min-h-screen zones-container">
        <SideBar />
        <main className="flex flex-col gap-6 justify-start [grid-area:main]  items-center  p-4 min-w-0">
          <Outlet />
        </main>
      </div>
    </>
  );
}
