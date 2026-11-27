import SideBar from "../sections/SideBar";
import { Outlet } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="min-w-full min-h-screen zones-container">
        <SideBar />
        <main className="flex-col m-4 gap-6 justify-start [grid-area:main] flex items-center">
          <Outlet />
        </main>
      </div>
    </>
  );
}
