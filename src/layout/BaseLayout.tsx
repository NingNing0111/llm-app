import { Outlet } from "@tanstack/react-router";
import Sidebar from "./sidebar";

const BaseLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      {/* 主体内容 */}
      <main className="flex-1 bg-gray-100 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default BaseLayout;
