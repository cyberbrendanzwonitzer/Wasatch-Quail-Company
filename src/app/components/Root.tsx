import { Outlet } from "react-router";
import Navigation from "./Navigation";
import Footer from "./Footer";

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
