import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Bell,
  Maximize2,
  Globe,
  Moon,
  Settings,
  Search,
  User,
  CreditCard,
  Users,
  Calendar,
  Tag,
} from "lucide-react";

export default function Navbar({ collapsed, setCollapsed }) {
  const [openSearch, setOpenSearch] = useState(false);
  const searchRef = useRef();

  const [openNotifications, setOpenNotifications] = useState(false);
  const [activeTab, setActiveTab] = useState("messages");
  const notificationRef = useRef();

  const [openLang, setOpenLang] = useState(false);
  const langRef = useRef();

  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef();

  const [openSearchDropdown, setOpenSearchDropdown] = useState(false);
  const desktopSearchRef = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setOpenSearch(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setOpenNotifications(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setOpenLang(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(e.target)
      ) {
        setOpenSearchDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <header
        className="
    w-full
    bg-[#f8fafc]
    border-b
    px-3 sm:px-4 md:px-6
    py-2
    flex items-center justify-between
  "
      >

        {/* LEFT */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <ArrowLeft
              size={16}
              className={`transition ${collapsed ? "rotate-180" : ""}`}
            />
          </button>

          <h1 className="text-lg font-semibold whitespace-nowrap">
            LU<span className="text-red-500">N</span>O
          </h1>
        </div>

        {/* CENTER SEARCH (desktop) */}
        {/* CENTER SEARCH (desktop) */}
        <div className="hidden md:flex flex-1 justify-center px-4">
          <div ref={desktopSearchRef} className="relative w-full max-w-lg">

            {/* INPUT */}
            <div
              onClick={() => setOpenSearchDropdown(true)}
              className="
        flex items-center bg-white border rounded-lg
        px-3 py-2 cursor-text
      "
            >
              <Search size={16} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Enter your search key word"
                className="w-full outline-none text-sm bg-transparent"
                onFocus={() => setOpenSearchDropdown(true)}
              />
            </div>

            {/* 🔽 DROPDOWN */}
            {openSearchDropdown && (
              <div
                className="
          absolute left-0 mt-2
          w-full
          bg-white rounded-xl shadow-lg border
          z-50 p-4
        "
              >
                {/* RECENT SEARCHES */}
                <p className="text-xs text-gray-400 mb-2">
                  RECENT SEARCHES
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {[
                    { name: "HRMS Admin", color: "bg-red-500" },
                    { name: "Hospital Admin", color: "bg-yellow-400" },
                    { name: "Project", color: "bg-green-600" },
                    { name: "Social App", color: "bg-teal-500" },
                    { name: "University Admin", color: "bg-blue-600" },
                  ].map((item, i) => (
                    <span
                      key={i}
                      className={`
                ${item.color}
                text-white text-xs px-3 py-1.5 rounded-md
              `}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>

                {/* SUGGESTIONS */}
                <p className="text-xs text-gray-400 mb-2">
                  SUGGESTIONS
                </p>

                <div className="divide-y text-sm">
                  {[
                    "Cras justo odio",
                    "Date Range Picker",
                    "Image Input",
                    "DataTables for jQuery",
                    "Development Setup",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="py-2 hover:bg-gray-100 cursor-pointer px-2 rounded"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* MOBILE SEARCH */}
          {/* <button
      onClick={() => setOpenSearch(true)}
      className="md:hidden icon-btn"
    >
      <Search size={16} />
    </button> */}

          {/* NOTIFICATION */}
          <button
            onClick={() => setOpenNotifications(!openNotifications)}
            className="relative icon-btn"
          >
            <Bell size={16} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
              14
            </span>
          </button>

          {/* MAXIMIZE */}
          <button className="icon-btn">
            <Maximize2 size={16} />
          </button>

          {/* 🌐 LANGUAGE (keep your dropdown here) */}
          <div
            ref={langRef}
            className="relative"
            onMouseEnter={() => window.innerWidth >= 768 && setOpenLang(true)}
            onMouseLeave={() => window.innerWidth >= 768 && setOpenLang(false)}
          >
            {/* 🌐 BUTTON */}
            <button
              onClick={() => setOpenLang(!openLang)}
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-gray-200"
            >
              <Globe size={16} />
            </button>

            {/* 🌐 DROPDOWN */}
            {openLang && (
              <div
                className="
        absolute right-0 mt-2
        w-[260px] sm:w-64
        max-w-[95vw]
        bg-white rounded-xl shadow-lg border z-50
        overflow-hidden
      "
              >
                {[
                  {
                    name: "UK English",
                    flag: "https://flagcdn.com/w40/gb.png",
                  },
                  {
                    name: "US English",
                    flag: "https://flagcdn.com/w40/us.png",
                  },
                  {
                    name: "Germany",
                    flag: "https://flagcdn.com/w40/de.png",
                  },
                  {
                    name: "Hindi",
                    flag: "https://flagcdn.com/w40/in.png",
                  },
                  {
                    name: "Saudi Arabia",
                    flag: "https://flagcdn.com/w40/sa.png",
                  },
                ].map((item, i) => (
                  <button
                    key={i}
                    className="
            w-full flex items-center gap-3
            px-4 py-2.5 text-sm
            hover:bg-gray-100 transition
          "
                  >
                    {/* FLAG IMAGE */}
                    <img
                      src={item.flag}
                      alt={item.name}
                      className="w-5 h-4 object-cover rounded-sm"
                    />

                    {/* TEXT */}
                    <span className="text-gray-700">{item.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* DARK MODE */}
          <button className="icon-btn">
            <Moon size={16} />
          </button>

          {/* PROFILE */}
          <div ref={profileRef} className="relative">
            {/* PROFILE IMAGE */}
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              onClick={() => setOpenProfile(!openProfile)}
              className="
      w-8 h-8 sm:w-9 sm:h-9
      rounded-full border
      cursor-pointer object-cover
    "
            />

            {/* DROPDOWN */}
            {openProfile && (
              <div
                className="
        absolute right-0 sm:right-0
        mt-2
        w-[92vw] sm:w-72
        max-w-[320px]
        bg-white rounded-xl shadow-lg
        border z-50 overflow-hidden
      "
              >
                {/* USER INFO */}
                <div className="px-4 py-3 border-b">
                  <p className="font-medium text-sm sm:text-base">
                    Allie Grater
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    alliegrater@luno.com
                  </p>
                </div>

                {/* MENU ITEMS */}
                <div className="py-2 text-sm">

                  {[
                    { name: "My Profile", icon: <User size={16} /> },
                    { name: "Settings", icon: <Settings size={16} /> },
                    { name: "Billing", icon: <CreditCard size={16} /> },
                    { name: "Manage Team", icon: <Users size={16} /> },
                    { name: "My Events", icon: <Calendar size={16} /> },
                    { name: "Support Ticket", icon: <Tag size={16} /> },
                  ].map((item, i) => (
                    <button
                      key={i}
                      className="
              w-full flex items-center gap-3
              px-4 py-2.5
              text-gray-700 text-sm
              hover:bg-gray-100 active:bg-gray-200
              transition
            "
                    >
                      <span className="text-gray-500">
                        {item.icon}
                      </span>
                      {item.name}
                    </button>
                  ))}

                </div>

                {/* SIGN OUT */}
                <button
                  className="
          w-full
          bg-red-500 text-white
          py-2.5
          text-sm font-medium
          hover:bg-red-600 active:bg-red-700
          transition
        "
                >
                  SIGN OUT
                </button>
              </div>
            )}
          </div>
          {/* SETTINGS */}
          <button className="icon-btn">
            <Settings size={16} />
          </button>

        </div>
      </header>

      {openNotifications && (
        <div className="absolute right-2 sm:right-6 mt-2 w-[95%] sm:w-[380px] bg-white rounded-xl shadow-lg z-50"
          ref={notificationRef}
        >
          {/* HEADER */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h2 className="font-semibold text-gray-700">Notifications Center</h2>
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              14
            </span>
          </div>

          {/* TABS */}
          <div className="flex justify-around text-sm text-gray-500 border-b">
            {["messages", "events", "logs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 relative ${activeTab === tab ? "text-purple-600 font-medium" : ""
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}

                {activeTab === tab && (
                  <span className="absolute left-0 bottom-0 w-full h-[3px] bg-purple-600 rounded-full"></span>
                )}
              </button>
            ))}
          </div>

          {/* CONTENT */}
          <div className="max-h-60 overflow-y-auto">

            {activeTab === "messages" && (
              <div className="p-3 space-y-3">
                <div className="flex gap-3 items-start">
                  <img src="https://i.pravatar.cc/40?img=1" className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-sm font-medium">Olive Tree</p>
                    <p className="text-xs text-gray-500">making it over 2000 years old</p>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">13MIN</span>
                </div>

                <div className="flex gap-3 items-start">
                  <img src="https://i.pravatar.cc/40?img=2" className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-sm font-medium">Del Phineum</p>
                    <p className="text-xs text-gray-500">There are many variations</p>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">1HR</span>
                </div>
              </div>
            )}

            {activeTab === "events" && (
              <div className="p-3 text-sm text-gray-600">
                🎉 New event created<br />
                📅 Meeting at 4PM
              </div>
            )}

            {activeTab === "logs" && (
              <div className="p-3 text-sm text-gray-600">
                ✅ System updated<br />
                🔐 Login from new device
              </div>
            )}
          </div>

          {/* FOOTER */}
          <div className="bg-purple-700 text-white text-center py-2 rounded-b-xl cursor-pointer hover:bg-purple-800">
            View all notifications
          </div>
        </div>
      )}

      {/* 🔍 MOBILE SEARCH OVERLAY */}
      {openSearch && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-start justify-center pt-20">
          <div
            ref={searchRef}
            className="bg-white w-[90%] max-w-md rounded-xl shadow-lg p-4"
          >
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Search size={16} className="text-gray-400 mr-2" />
              <input
                autoFocus
                type="text"
                placeholder="Enter your search..."
                className="w-full outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}