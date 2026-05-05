import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Footer from "./components/layout/Footer";

import Analysis from "./pages/Dashboard/Analysis";
import SupportChat from "./components/layout/SupportChat";

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="h-screen flex overflow-hidden bg-[#f8fafc]">

      {/* SIDEBAR */}
      <div
        className={`h-full transition-all duration-300 ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        <Sidebar collapsed={collapsed} />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* PAGE + FOOTER SCROLL TOGETHER */}
        <main className="flex-1 overflow-y-auto bg-[#f8fafc]">

          <div className="p-4 sm:p-6">
            <Routes>
              <Route path="/" element={<Analysis />} />
            </Routes>
          </div>

          {/* ✅ Footer inside scroll */}
          <Footer />
          <SupportChat/>

        </main>

      </div>
    </div>
  );
}