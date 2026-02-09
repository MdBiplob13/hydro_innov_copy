import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "../components/AppSidebar";

export default function RootLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="w-full flex items-center justify-between h-10 bg-white shadow px-5">
          <SidebarTrigger />
          {/* Add a logout button or user info here if needed */}
          <div className="flex items-center gap-2">
            <span>Welcome, Admin</span>
            <button 
              onClick={() => {
                // Add your logout logic here
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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