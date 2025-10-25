import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import logo from "../assets/logo.jpg";
import icon from "../assets/icon.jpg";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("You have logged out successfully!");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="bg-base-100 shadow-sm ">
      <div className="navbar container mx-auto ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100  z-1 mt-3 w-52 p-2 font-semibold"
            >
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block px-2 py1 transition-all duration-200 ${
                      isActive
                        ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                        : "text-gray-700 hover:text-[#632ee3]"
                    }`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `block px-2 py1 transition-all duration-200 ${
                      isActive
                        ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                        : "text-gray-700 hover:text-[#632ee3]"
                    }`
                  }
                >
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `block px-2 py1 transition-all duration-200 ${
                      isActive
                        ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                        : "text-gray-700 hover:text-[#632ee3]"
                    }`
                  }
                >
                  My Profile
                </NavLink>
              </li>
            </ul>
          </div>
          <Link to="/" className="flex items-center text-lg  md:text-xl">
            <img className="w-16 h-16" src={logo} alt="" />
            <span className="font-bold">CozyPaws</span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-bold text-sm gap-6">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block px-2 py1 transition-all duration-200 ${
                    isActive
                      ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                      : "text-gray-700 hover:text-[#632ee3]"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Services"
                className={({ isActive }) =>
                  `block px-2 py1 transition-all duration-200 ${
                    isActive
                      ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                      : "text-gray-700 hover:text-[#632ee3]"
                  }`
                }
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `block px-2 py1 transition-all duration-200 ${
                    isActive
                      ? "text-[#632ee3] underline underline-offset-4 font-semibold"
                      : "text-gray-700 hover:text-[#632ee3]"
                  }`
                }
              >
                My Profile
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="relative group cursor-pointer">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="User"
                    onError={(e) => (e.target.src = icon)}
                    className="rounded-full w-8 h-8 border border-gray-300 object-cover"
                  />
                ) : (
                  <div className="rounded-full w-8 h-8 border border-gray-300 flex justify-center items-center text-sm font-semibold">
                    {user.displayName
                      ? user.displayName.charAt(0).toUpperCase()
                      : "U"}
                  </div>
                )}

                <span className="absolute bottom-[-35px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
                  {user.displayName || "User"}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="w-full sm:w-auto px-5  py-2  font-semibold text-white rounded-lg bg-blue-500 shadow-md hover:shadow-lg hover:bg-blue-600 transition-colors duration-200  text-center cursor-pointer "
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth/login"
              className="px-5 py-2 text-sm sm:text-base font-semibold text-white hover:bg-blue-600 rounded-lg bg-blue-500 transition-colors duration-200 w-full sm:w-auto cursor-pointer text-center "
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
