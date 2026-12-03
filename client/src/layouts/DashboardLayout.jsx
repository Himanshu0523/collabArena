import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#080b13] text-slate-100">
      <Navbar />
      <main className="min-h-screen pt-[72px]">
        <Outlet />
      </main>
    </div>
  );
}
