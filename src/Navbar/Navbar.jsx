import { faMoon, faSun } from "@fortawesome/free-regular-svg-icons";
import { faLongArrowAltRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import favIconW from "../assets/droneB.png";
import favIconB from "../assets/droneW.png";
function Navbar({ theme, setTheme }) {
  const [menu, setMenu] = useState(false);
  const closeMenu = () => setMenu(false);
  return (
    <>
      <nav className="bg-transparent absolute w-full z-20 top-0 inset-s-0  rounded-3xl my-3 md:m-0 md:p-5 md:rounded-none">
        <div className="lg:max-w-7xl flex flex-wrap items-center justify-between lg:mx-auto py-3 lg:py-7 px-3">
          <span className="self-center flex  gap-2 justify-center items-center lg:self-center text-2xl lg:text-4xl tracking-wide md:tracking-widest font-medium line-clamp-1 text-green-950 dark:text-white whitespace-nowrap">
            <img
              src={`${theme === "light" ? favIconW : favIconB}`}
              alt="logo"
              className="w-7 h-7"
            />
            AERON X1
          </span>
          <div className="flex md:gap-3 justify-center items-center  md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <div className="border  dark:border-amber-50/20 p-1 rounded-full text-xl flex justify-center items-center gap-1">
              <button
                className={`${theme === "dark" ? "rounded-3xl bg-green-700/80 text-white " : ""} flex justify-center items-center`}
                onClick={(_) => setTheme("dark")}
              >
                <FontAwesomeIcon icon={faMoon} className="p-3" />
              </button>
              <button
                className={`${theme === "light" ? "rounded-3xl bg-gray-200 text-green-900 " : ""} flex justify-center items-center`}
                onClick={(_) => setTheme("light")}
              >
                <FontAwesomeIcon icon={faSun} className="p-3" />
              </button>
            </div>
            <button
              className={`bg-green-700/80 text-lg px-5 rounded-4xl md:flex hidden text-white p-3  justify-center items-center gap-2 hover:translate-x-2 transition-all duration-300`}
            >
              <span>Get AERON</span>
              <FontAwesomeIcon icon={faLongArrowAltRight} />
            </button>
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-xl text-body border border-emerald-950 rounded-xl md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
              aria-controls="navbar-sticky"
              aria-expanded={menu}
              onClick={(_) => setMenu(!menu)}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth={2}
                  d="M5 7h14M5 12h14M5 17h14"
                />
              </svg>
            </button>
          </div>
          <div
            className={`  ${menu ? "flex flex-col bg-green-50/80 p-3 rounded-3xl" : "hidden"}  w-full md:flex md:w-auto md:order-1`}
            id="navbar-sticky"
          >
            <ul className="flex flex-col p-4 md:p-0 text-lg mt-4 mb-2 border border-default rounded-2xl bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary  lg:flex">
              <li>
                <a
                  href="#features"
                  className="block py-2 px-3 text-green-950/90 hover:text-green-700 hover:transition-all font-serif  hover:duration-200 dark:text-white dark:hover:text-green-700 bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0"
                  aria-current="page"
                  onClick={(_) => closeMenu()}
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="block py-2 px-3 text-green-950/90 hover:text-green-700 hover:transition-all font-serif  hover:duration-200 dark:text-white dark:hover:text-green-700 bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0"
                  aria-current="page"
                  onClick={(_) => closeMenu()}
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="block py-2 px-3 text-green-950/90 hover:text-green-700 hover:transition-all font-serif  hover:duration-200 dark:text-white dark:hover:text-green-700 bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0"
                  aria-current="page"
                  onClick={(_) => closeMenu()}
                >
                  Pricing
                </a>
              </li>
            </ul>
            <button
              className={`bg-green-700/80 text-lg px-5 rounded-4xl ${menu ? "flex" : "hidden"} text-white p-3 flex justify-center items-center gap-2 hover:translate-x-2 transition-all duration-300`}
              onClick={(_) => closeMenu()}
            >
              <span>Get AERON</span>
              <FontAwesomeIcon icon={faLongArrowAltRight} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
