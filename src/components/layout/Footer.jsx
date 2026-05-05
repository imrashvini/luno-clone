function Footer() {
  return (
    <footer className="
      w-full bg-[#f8fafc] border-t
      px-4 sm:px-6 py-3
      flex flex-col sm:flex-row
      items-center
      justify-between
      gap-2 sm:gap-0
      text-xs sm:text-sm text-gray-500
      text-center sm:text-left
    ">

      {/* LEFT */}
      <p className="order-2 sm:order-1">
        © 2026 Luno, All Rights Reserved.
      </p>

      {/* CENTER */}
      <h1 className="
        text-gray-700 font-semibold tracking-wide
        text-sm sm:text-base
        order-1 sm:order-2
      ">
        LU<span className="text-red-500">N</span>O
      </h1>

      {/* RIGHT */}
      <div className="
        flex gap-4 sm:gap-6
        order-3
      ">
        <span className="cursor-pointer hover:text-gray-700">
          Portfolio
        </span>
        <span className="cursor-pointer hover:text-gray-700">
          License
        </span>
      </div>

    </footer>
  );
}

export default Footer;