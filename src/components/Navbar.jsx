import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("You logout successfully!");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="navbar bg-base-100 py-2 w-11/12 mx-auto">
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
        <Link to="/" className="btn btn-ghost text-xl">
          {/* <img className="w-8 h-8" src="" alt="" /> */}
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
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="User"
                className="rounded-full w-8 h-8 border border-gray-300"
              />
            ) : (
              <div className="rounded-full w-8 h-8 border border-gray-300 flex justify-center items-center text-sm font-semibold">
                {user.displayName ? user.displayName.charAt(0) : "U"}
              </div>
            )}

            <span className="font-medium text-gray-700 hidden sm:block">
              {user.displayName || "User"}
            </span>
            <button onClick={handleLogout} className="btn btn-sm btn-outline">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/auth/login" className="btn btn-active ">
            {" "}
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
