import { useState } from "react";
import { GoHeart } from "react-icons/go";
import { IoCartOutline, IoSearchSharp, IoMenu, IoClose } from "react-icons/io5";
import { TbUser } from "react-icons/tb";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { title: "Home", to: "/" },
    { title: "About", to: "/about" },
    { title: "Contact Us", to: "/contact" },
    { title: "Blog", to: "/blog" },
  ];

  return (
    <nav className="text-gray-800 bg-white border-b border-b-slate-200">
      <div className="container mx-auto px-3 md:px-0">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="text-xl font-semibold">
            Cyber
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex items-center relative">
            <IoSearchSharp className="absolute left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="py-2 pl-10 pr-4 bg-[#F5F5F5] rounded-md outline-0 w-72"
            />
          </div>

          {/* Links - Desktop */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map(({ title, to }, index) => (
              <NavLink
                key={index}
                to={to}
                className="opacity-50 hover:opacity-100 duration-300"
              >
                {title}
              </NavLink>
            ))}
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-5 text-lg md:text-2xl">
            <GoHeart />
            <IoCartOutline />
            <TbUser />

            {/* Toggle Button */}
            <button className="lg:hidden" onClick={() => setOpen(!open)}>
              {open ? <IoClose /> : <IoMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-4">
            {/* Search - Mobile */}
            <div className="flex items-center relative">
              <IoSearchSharp className="absolute left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full py-2 pl-10 pr-4 bg-[#F5F5F5] rounded-md outline-0"
              />
            </div>

            {/* Links - Mobile */}
            <ul className="flex flex-col gap-3">
              {links.map(({ title, to }, index) => (
                <NavLink
                  key={index}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="opacity-70 hover:opacity-100 duration-300"
                >
                  {title}
                </NavLink>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
