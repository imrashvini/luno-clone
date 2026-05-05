import { useState } from "react";
import {
    Mail,
    Download,
    Share2,
    MoreHorizontal,
    FileText,
} from "lucide-react";

export default function Dashboard() {
    return (
        <div className="p-4 sm:p-6 bg-[#f8fafc] min-h-screen">

            {/* ================= HEADER ================= */}
            <div className="mb-6">

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">

                    {/* LEFT */}
                    <div className="w-full lg:w-auto">
                        <p className="text-xs sm:text-sm text-gray-500">
                            <span className="text-[#be123c]">Home</span> / Dashboard
                        </p>

                        <h1 className="text-lg sm:text-xl md:text-[22px] font-semibold text-gray-800 mt-1">
                            Welcome back, Allie!
                        </h1>

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            You have 12 new messages and 7 new notifications.
                        </p>
                    </div>

                    {/* RIGHT */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-[#e5e7eb] rounded-lg px-3 py-2 w-full sm:w-auto justify-between">

                        <span className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">
                            04/12/2023 - 04/01/2024
                        </span>

                        <div className="flex items-center gap-3 text-gray-600 w-full sm:w-auto justify-between sm:justify-center">
                            <Mail size={16} className="cursor-pointer hover:text-[#be123c]" />
                            <Download size={16} className="cursor-pointer hover:text-[#be123c]" />
                            <Share2 size={16} className="cursor-pointer hover:text-[#be123c]" />
                        </div>
                    </div>

                </div>

                {/* ================= STATS ================= */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">

                    {[
                        { title: "NEW EMPLOYEE", value: "51", growth: "13%", color: "bg-[#f43f5e]" },
                        { title: "EXPENSE", value: "$3,251", growth: "13%", color: "bg-[#fb7185]" },
                        { title: "REVENUE", value: "$18,925", growth: "78%", color: "bg-[#22c55e]" },
                        { title: "NEW LEADS", value: "125", growth: "55%", color: "bg-[#facc15]" },
                    ].map((card, i) => (
                        <div
                            key={i}
                            className="bg-white border border-dashed border-[#e6e8ec] rounded-xl p-4 sm:p-5 relative hover:shadow-md transition"
                        >

                            <h4 className="text-[10px] sm:text-xs text-gray-500">
                                {card.title}
                            </h4>

                            <p className="text-lg sm:text-xl font-semibold mt-2">
                                {card.value}
                            </p>

                            <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                                ↑ {card.growth} Analytics for last week
                            </p>

                            <div className={`absolute bottom-0 left-0 w-full h-1 ${card.color} rounded-b-xl`} />
                        </div>
                    ))}

                </div>
            </div>

            {/* ================= ANALYSIS SECTION ================= */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6">

                {/* LEFT CARD */}
                <div className="xl:col-span-4">
                    <div className="h-full rounded-xl p-5 sm:p-6 lg:p-8 text-white 
bg-gradient-to-br from-[#6b4c9a] via-[#7b4f86] to-[#c94b6c]
border border-dashed border-white/30 flex flex-col justify-center">

                        <h2 className="text-lg sm:text-xl lg:text-[22px] font-semibold mb-3 sm:mb-4">
                            Welcome Back, Chris!!
                        </h2>

                        <p className="text-xs sm:text-sm leading-relaxed text-white/90 mb-4 sm:mb-6">
                            <span className="font-semibold">Need help?</span> Check out the
                            documentation of Luno Admin. It includes tons of{" "}
                            <span className="font-semibold">Widgets, Components</span>, and{" "}
                            <span className="font-semibold">Elements</span>.
                        </p>

                        <button className="bg-white/90 text-gray-700 px-4 sm:px-5 py-2 rounded-md text-xs sm:text-sm w-fit hover:bg-white">
                            Visit Documentation
                        </button>
                    </div>
                </div>

                {/* RIGHT CHART */}
                <div className="xl:col-span-8">
                    <div className="bg-white rounded-xl border border-dashed border-[#e6e8ec] p-3 sm:p-4 md:p-6 h-full">

                        {/* HEADER */}
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <h3 className="text-xs sm:text-sm font-medium text-gray-700">
                                LUNO Revenue
                            </h3>
                            <MoreHorizontal className="text-gray-400 cursor-pointer" size={18} />
                        </div>

                        {/* CHART */}
                        <div className="w-full overflow-x-auto">
                            <div className="flex min-w-[500px] sm:min-w-[600px] h-[220px] sm:h-[260px] md:h-[280px]">

                                {/* Y AXIS + GRID */}
                                <div className="flex flex-col justify-between text-[8px] sm:text-[10px] text-gray-400 pr-2">
                                    {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0].map((val) => (
                                        <span key={val}>{val}</span>
                                    ))}
                                </div>

                                {/* BARS AREA */}
                                <div className="flex-1 relative border-l border-gray-200 pl-2 sm:pl-3">

                                    {/* GRID LINES */}
                                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                        {[...Array(11)].map((_, i) => (
                                            <div key={i} className="border-t border-gray-100 w-full" />
                                        ))}
                                    </div>

                                    {/* BARS */}
                                    <div className="relative flex items-end justify-between h-full">

                                        {[
                                            [20, 40, 100], [10, 20, 50], [50, 30, 10], [30, 50, 20],
                                            [40, 20, 20], [30, 20, 50], [50, 20, 10], [60, 10, 15],
                                            [5, 15, 60], [20, 40, 5], [30, 40, 20], [20, 50, 30],
                                        ].map((vals, i) => (
                                            <div key={i} className="flex flex-col items-center flex-1 group">

                                                {/* BAR */}
                                                <div className="w-3 sm:w-5 md:w-6 flex flex-col justify-end transition-all duration-300 group-hover:scale-110">

                                                    <div
                                                        style={{ height: `${vals[0]}px` }}
                                                        className="bg-[#c9c5bd] rounded-t-sm"
                                                    />

                                                    <div
                                                        style={{ height: `${vals[1]}px` }}
                                                        className="bg-[#4b3b72]"
                                                    />

                                                    <div
                                                        style={{ height: `${vals[2]}px` }}
                                                        className="bg-[#8e3a6d] rounded-b-sm"
                                                    />

                                                </div>

                                                {/* MONTH */}
                                                <span className="text-[8px] sm:text-[10px] text-gray-400 mt-1 sm:mt-2">
                                                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                                                </span>

                                            </div>
                                        ))}

                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* LEGEND */}
                        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mt-4 sm:mt-5 text-[10px] sm:text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                                <span className="w-2 sm:w-3 h-2 sm:h-3 bg-[#c9c5bd] rounded-full"></span> Income
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-2 sm:w-3 h-2 sm:h-3 bg-[#4b3b72] rounded-full"></span> Expense
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-2 sm:w-3 h-2 sm:h-3 bg-[#8e3a6d] rounded-full"></span> Revenue
                            </span>
                        </div>

                    </div>
                </div>
            </div>
            {/* ================= NEW SECTION ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mt-6">

                {/* SALES */}
                <div className="bg-white rounded-xl border border-dashed border-[#e6e8ec] p-4 sm:p-6 flex flex-col items-center">

                    <h3 className="text-sm text-gray-600 mb-4">Sales by Category</h3>

                    {/* ✅ REAL DONUT USING CONIC GRADIENT */}
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full 
            bg-[conic-gradient(#bfb8ae_0%_40%,#4b3b72_40%_75%,#8e3a6d_75%_100%)]">

                        {/* INNER CIRCLE */}
                        <div className="absolute inset-4 sm:inset-5 bg-white rounded-full flex items-center justify-center">
                            <div className="text-center text-xs sm:text-sm text-gray-600">
                                <p>Total</p>
                                <p className="font-semibold text-sm sm:text-base">100</p>
                            </div>
                        </div>
                    </div>

                    {/* LEGEND */}
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-500 mt-4">
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-[#bfb8ae]" />series-1
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-[#4b3b72]" />series-2
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-[#8e3a6d]" />series-3
                        </span>
                    </div>
                </div>

                {/* WALLET */}
                <div className="bg-white rounded-xl border border-dashed border-[#e6e8ec] p-4 sm:p-6">
                    <h3 className="text-sm text-gray-600 mb-3">My Wallet</h3>

                    <p className="text-lg sm:text-xl font-semibold">0.0386245 BTC</p>

                    <p className="text-xs sm:text-sm text-gray-500 mb-4">
                        Available BTC{" "}
                        <span className="text-purple-600 cursor-pointer">
                            View Account
                        </span>
                    </p>

                    <p className="text-xs text-gray-500">BUY THIS MONTH</p>
                    <p className="mb-3 text-sm sm:text-base">3.0675432 BTC</p>

                    <p className="text-xs text-gray-500">SELL THIS MONTH</p>
                    <p className="text-sm sm:text-base">2.0345618 BTC</p>

                    <div className="flex flex-col sm:flex-row gap-3 mt-5">
                        <button className="bg-gray-700 text-white px-4 py-2 rounded-md text-sm w-full">
                            Buy
                        </button>
                        <button className="border px-4 py-2 rounded-md text-sm w-full hover:bg-gray-700 hover:text-white transition">
                            Sell
                        </button>
                    </div>
                </div>

                {/* DOWNLOADS */}
                <div className="bg-white rounded-xl border border-dashed border-[#e6e8ec] p-4 sm:p-6">
                    <div className="flex justify-between mb-4">
                        <h3 className="text-sm text-gray-600">Downloads</h3>
                        <MoreHorizontal size={18} />
                    </div>

                    {[
                        { name: "LUNO_admin.zip", width: "60%" },
                        { name: "report_2020.pdf", width: "80%" },
                        { name: "package.json", width: "30%" },
                        { name: "bootstrap.min.css", width: "90%" },
                    ].map((file, i) => (
                        <div key={i} className="mb-4">

                            <div className="flex items-center gap-3 mb-1">
                                <FileText size={16} className="text-purple-600" />
                                <p className="text-xs sm:text-sm text-gray-700 truncate">
                                    {file.name}
                                </p>
                            </div>

                            <div className="h-1 bg-gray-200 rounded-full">
                                <div
                                    className="h-1 bg-gray-700 rounded-full"
                                    style={{ width: file.width }}
                                ></div>
                            </div>

                        </div>
                    ))}

                    <p className="text-[10px] sm:text-xs text-gray-400 mt-2">
                        Showing 4 out of 24 downloads.
                    </p>
                </div>

            </div>

            {/* ================= REPORTS OVERVIEW ================= */}
            <div className="mt-4 sm:mt-6">
                <div className="bg-white rounded-xl border border-dashed border-[#e6e8ec] p-4 sm:p-6">

                    {/* HEADER */}
                    <div className="flex justify-between items-center mb-3 sm:mb-4">
                        <h3 className="text-xs sm:text-sm text-gray-600">
                            Reports overview
                        </h3>
                        <MoreHorizontal size={18} className="text-gray-400 cursor-pointer" />
                    </div>

                    {/* VALUE */}
                    <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2 sm:mb-3">
                        $7,431.14 USD
                    </h2>

                    {/* PROGRESS BAR */}
                    <div className="w-full">
                        <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden flex">
                            <div className="bg-[#bfb8ae] w-[30%]" />
                            <div className="bg-[#4b3b72] w-[30%]" />
                            <div className="bg-[#8e3a6d] w-[20%]" />
                        </div>

                        <div className="flex justify-between text-[10px] sm:text-[11px] text-gray-400 mt-1">
                            <span>0%</span>
                            <span>100%</span>
                        </div>
                    </div>

                    {/* TABLE */}
                    <div className="mt-4 sm:mt-6 divide-y border-t border-dashed">

                        {[
                            {
                                label: "Gross value",
                                value: "$3,500.71",
                                color: "bg-[#bfb8ae]",
                                badge: "+12.1%",
                                badgeColor: "bg-green-600",
                            },
                            {
                                label: "Net volume from sales",
                                value: "$2,980.45",
                                color: "bg-[#4b3b72]",
                                badge: "+6.9%",
                                badgeColor: "bg-yellow-400 text-black",
                            },
                            {
                                label: "New volume from sales",
                                value: "$950.00",
                                color: "bg-[#8e3a6d]",
                                badge: "-1.5%",
                                badgeColor: "bg-red-500",
                            },
                            {
                                label: "Other",
                                value: "32",
                                color: "bg-[#f43f5e]",
                                badge: "1.9%",
                                badgeColor: "bg-green-600",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-center py-3 sm:py-4 gap-2 sm:gap-3"
                            >

                                {/* LEFT */}
                                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                                    <span className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${item.color}`} />
                                    {item.label}
                                </div>

                                {/* VALUE */}
                                <div className="text-xs sm:text-sm text-gray-700 sm:text-left text-right">
                                    {item.value}
                                </div>

                                {/* BADGE */}
                                <div className="flex justify-end sm:justify-end">
                                    <span
                                        className={`text-[10px] sm:text-xs px-2 py-1 rounded-md text-white ${item.badgeColor}`}
                                    >
                                        {item.badge}
                                    </span>
                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </div>
    );
}