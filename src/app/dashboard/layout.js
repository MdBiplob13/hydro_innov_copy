// app/dashboard/layout.js
"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "../components/AppSidebar";
import { useRouter } from "next/navigation";

export default function RootLayout({ children }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("lang");
    router.push("/login");
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="w-full flex items-center justify-between h-10 bg-white shadow px-5">
          <SidebarTrigger />
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Admin Panel</span>
            <button 
              onClick={handleLogout}
              className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
}