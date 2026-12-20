import Header from "@/components/header";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">
        <Header />
        <Outlet />
      </main>
      <footer className="p-6 text-center text-sm text-muted-foreground mt-10 border-t">
        Made by Tushar Kumar Bhushan
      </footer>
    </div>
  );
};

export default AppLayout;
