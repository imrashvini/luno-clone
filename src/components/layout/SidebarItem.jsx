// import { NavLink } from "react-router-dom";
// import { ChevronRight } from "lucide-react";

// export default function SidebarItem({ icon, label, to }) {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `flex items-center justify-between h-[40px] px-3 rounded-md text-[15px] transition-all
//         ${
//           isActive
//             ? "text-[#be123c]"
//             : "text-gray-600 hover:text-[#be123c]"
//         }`
//       }
//     >
//       <div className="flex items-center gap-3">
//         <span className="text-gray-500">{icon}</span>
//         <span className="font-medium">{label}</span>
//       </div>

//       <ChevronRight size={15} className="text-gray-300" />
//     </NavLink>
//   );
// }