import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import HeaderNavbar from "./Navbar";
import Footer from "./Footer";

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-neutral-50 px-4">
      <div className="w-10 h-10 border-4 border-[#2B184A]/20 border-t-[#2B184A] rounded-full animate-spin" />
      <p className="mt-3 text-sm font-semibold text-neutral-700">
        माहिती लोड होत आहे...
      </p>
    </div>
  );
}

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      {/* Persistent Top Header & Navigation */}
      <HeaderNavbar />

      {/* Dynamic Route Content with Suspense Boundary */}
      <main className="flex-1 w-full">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Persistent Footer */}
      <Footer />
    </div>
  );
}