import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";

export default function SupportChat() {
  const [open, setOpen] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (chatRef.current && !chatRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* 💬 CHAT POPUP */}
      <div
        ref={chatRef}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className={`
          fixed z-50 bottom-20 right-4 sm:right-6
          w-[90%] sm:w-[360px]
          transition-all duration-300
          ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
        `}
      >
        <div className="backdrop-blur-2xl bg-white/40 border border-white/30 shadow-2xl rounded-2xl overflow-hidden">

          {/* HEADER (title removed) */}
          <div className="flex justify-end p-3">
            <X
              size={16}
              className="cursor-pointer text-gray-600 hover:text-black hover:scale-110 transition"
              onClick={() => setOpen(false)}
            />
          </div>

          {/* BODY */}
          <div className="px-4 pb-4 space-y-3 text-sm text-gray-800 max-h-[260px] overflow-y-auto">

            <div className="bg-white/60 backdrop-blur p-3 rounded-xl shadow-sm">
              Have a question or need assistance? <br />
              <span className="font-semibold">Let’s chat!</span>
            </div>

            <button className="w-full border border-indigo-400 text-indigo-600 rounded-xl py-2 hover:bg-indigo-50 transition">
              Welcome to ThemeMakker
            </button>

            <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl py-2 hover:opacity-90 transition shadow-md">
              Need expert guidance for next project?
            </button>

            <button className="w-full border border-indigo-400 text-indigo-600 rounded-xl py-2 hover:bg-indigo-50 transition">
              Schedule a meeting with our Technology Consultant
            </button>

            <button className="w-full border border-indigo-400 text-indigo-600 rounded-xl py-2 hover:bg-indigo-50 transition">
              Email: biz@thememakker.com
            </button>
          </div>

          {/* INPUT */}
          <div className="border-t bg-white/50 backdrop-blur flex items-center gap-2 p-2">
            <input
              type="text"
              placeholder="Type message..."
              className="flex-1 px-3 py-2 text-sm bg-white/70 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-2 rounded-lg hover:opacity-90 transition">
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 🔵 SUPPORT BUTTON */}
      <div
        className="fixed bottom-5 right-4 sm:right-6 z-50"
        onMouseEnter={() => setOpen(true)}
      >
        <button
          className="
            bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600
            text-white px-5 py-2.5 rounded-full
            shadow-xl flex items-center gap-2
            transition-all duration-300 
            hover:scale-110 hover:shadow-2xl
          "
        >
          Support
          <span className="bg-red-500 text-xs px-2 py-0.5 rounded-full animate-pulse">
            1
          </span>
        </button>
      </div>
    </>
  );
}