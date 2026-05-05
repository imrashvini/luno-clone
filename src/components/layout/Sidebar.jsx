import React, { useState, useRef, useEffect } from "react";
import {
  Home,
  LayoutDashboard,
  AppWindow,
  Layers,
  FileText,
  Shield,
  Menu,
  ChevronDown,
  ChevronRight,
  Plus,
  FileBox,
  LayoutGrid,
  BookOpen,
  ClipboardList,
  Calendar,
  MessageSquare,
  MessageCircle,
  Power,
} from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar({ collapsed }) {
  const [openDashboard, setOpenDashboard] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const menuRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`${collapsed ? "w-20" : "w-72"
        } h-screen bg-[#f8fafc] border-r flex flex-col transition-all duration-300`}
    >
      {/* SCROLL AREA */}
      <div className="flex-1 overflow-y-auto px-3 py-4">

        {/* HEADER */}
        {!collapsed && (
          <div className="flex items-center justify-between mb-6 px-2">
            <h1 className="text-lg font-semibold text-gray-700">
              LUNO <span className="font-normal">Admin</span>
            </h1>

            <div ref={menuRef} className="relative">
              <div
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300"
              >
                •••
              </div>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50 text-sm">
                  {["Landing Page", "Inventory", "eCommerce", "HRMS"].map(
                    (item, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROJECT SELECT */}
        {!collapsed && (
          <div className="flex items-center gap-2 mb-6 px-2">
            <select className="flex-1 px-3 py-2 rounded-full border text-sm bg-white">
              <option>Select Project</option>
              <option>Luno University</option>
              <option>Book Manager</option>
              <option>Luno Sass App</option>
            </select>

            <button className="w-9 h-9 bg-[#1e3a8a] text-white rounded-full flex items-center justify-center">
              <Plus size={16} />
            </button>
          </div>
        )}

        {/* MAIN */}
        {!collapsed && (
          <p className="text-xs text-gray-500 mb-3 px-2">MAIN</p>
        )}

        {/* DASHBOARD */}
        <div className="px-2">
          <div
            onClick={() => setOpenDashboard(!openDashboard)}
            className={`flex items-center ${collapsed ? "justify-center" : "justify-between"
              } py-2 cursor-pointer`}
          >
            <div
              className={`flex items-center ${collapsed ? "" : "gap-3"
                }`}
            >
              <Home size={20} className="text-[#be123c]" />
              {!collapsed && (
                <span className="text-[#be123c] font-medium">
                  My Dashboard
                </span>
              )}
            </div>

            {!collapsed &&
              (openDashboard ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              ))}
          </div>

          {!collapsed && openDashboard && (
            <div className="ml-5 border-l border-[#fda4af] pl-4 space-y-3 relative">

              {[
                { name: "Analysis", path: "/" },
                { name: "My Wallet", path: "/wallet" },
                { name: "Smart IOT", path: "/iot" },
              ].map((item, i) => (
                <NavLink
                  key={i}
                  to={item.path}
                  className={({ isActive }) =>
                    `group relative block pl-2 ${isActive
                      ? "text-[#be123c] font-medium"
                      : "text-gray-700 hover:text-[#be123c]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* 🔴 DOT (ACTIVE + HOVER) */}
                      <span
                        className={`
                absolute -left-[20px] top-1.5 w-2 h-2 rounded-full bg-[#be123c]
                transition-all duration-200
                ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"}
                group-hover:opacity-100 group-hover:scale-100
              `}
                      ></span>

                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}

            </div>
          )}
        </div>

        {/* OTHER MENUS */}
        {/* OTHER MENUS WITH SUBMENUS */}
        <div className="mt-6 space-y-2 px-2">

          {[
            {
              label: "Applications",
              icon: <AppWindow size={20} />,
              key: "apps",
              submenu: [
                "Calendar",
                "Email App",
                "Chat App",
                "Campaigns",
                "Social App",
                "File Manager",
                "Todo App",
                "Contact",
                "Task",
                "Project List",
              ],
            },
            {
              label: "More Pages",
              icon: <Layers size={20} />,
              key: "pages",
              submenu: ["My Profile", "Bookmarks", "Timeline", "Image Gallery", "Pricing", "Teams Board", "Support Ticket", "FAQs", "Search Page", "Footers"],
            },
            {
              label: "Account",
              icon: <FileText size={20} />,
              key: "account",
              submenu: ["Login", "Register", "Forgot Password"],
            },
            {
              label: "Authentication",
              icon: <Shield size={20} />,
              key: "auth",
              submenu: ["404", "Sign In", "Sign Up", "Forgot Password", "2-Step Authenticaion", "Lockscreen", "Maintenan"],
            },
            {
              label: "Menu Level",
              icon: <Menu size={20} />,
              key: "menu",
              submenu: ["Level 1", "Level 2", "Level 3"],
            },
          ].map((item) => (
            <div key={item.key}>

              {/* MAIN MENU */}
              <div
                onClick={() =>
                  setOpenMenu(openMenu === item.key ? null : item.key)
                }
                className={`flex items-center ${collapsed ? "justify-center" : "justify-between"
                  } py-2 cursor-pointer text-gray-700 hover:text-[#be123c]`}
              >
                <div className={`flex items-center ${collapsed ? "" : "gap-3"}`}>
                  {item.icon}
                  {!collapsed && item.label}
                </div>

                {!collapsed &&
                  (openMenu === item.key ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  ))}
              </div>

              {/* SUBMENU */}
              {!collapsed && openMenu === item.key && (
                <div className="ml-5 border-l border-[#fda4af] pl-4 space-y-2 relative">

                  {item.submenu.map((sub, i) => (
                    <div
                      key={i}
                      className="group relative text-sm text-gray-700 hover:text-[#be123c] cursor-pointer"
                    >
                      <span className="
                absolute -left-[20px] top-1.5 w-2 h-2 bg-[#be123c] rounded-full
                opacity-0 scale-75
                group-hover:opacity-100 group-hover:scale-100
                transition-all duration-200
              "></span>

                      {sub}
                    </div>
                  ))}

                </div>
              )}

            </div>
          ))}

        </div>

        {/* RESOURCES */}
        <div className="mt-8 px-2">
          {!collapsed && (
            <p className="text-xs text-gray-500 mb-3">RESOURCES</p>
          )}

          <div className="space-y-4">
            {[
              { icon: <FileBox size={20} />, label: "Modals Popups" },
              { icon: <LayoutGrid size={20} />, label: "Widget's" },
              { icon: <BookOpen size={20} />, label: "Documentation" },
              { icon: <ClipboardList size={20} />, label: "Changelog" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center ${collapsed ? "justify-center" : "gap-3"
                  } cursor-pointer hover:text-[#be123c]`}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ✅ ICON BAR (FIXED AT BOTTOM) */}
        <div className="p-3 border-t bg-[#f8fafc]">
          <div
            className={`bg-gray-200 rounded-2xl flex items-center ${collapsed
              ? "flex-col gap-4 py-4"
              : "justify-between px-6 py-3"
              }`}
          >
            {[Calendar, MessageSquare, MessageCircle, Power].map(
              (Icon, i) => (
                <Icon
                  key={i}
                  size={18}
                  className="text-gray-600 cursor-pointer hover:text-[#be123c]"
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;