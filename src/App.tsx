import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Lazy-loaded Layout
const AppLayout = lazy(() => import("./componets/layout/AppLayout"));

// Lazy-loaded Pages
const HomePage = lazy(() => import("./pages/HomePage"));


function FullScreenLoader() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-[#2B184A]/20 border-t-[#F39C12] rounded-full animate-spin" />
      <p className="mt-4 text-base font-bold text-[#2B184A]">
        ग्रामपंचायत करंजी खुर्द — संकेतस्थळ उघडत आहे...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<FullScreenLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}