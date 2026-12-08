import { faLongArrowAltUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

function Footer() {
  return (
    <>
      <footer>
        <div className="flex gap-5 flex-col md:flex-row justify-between items-center py-6 px-9 text-gray-800/60 dark:text-gray-50 dark:bg-emerald-950">
          <span className="font-medium text-xl">AERON</span>
          <span className="text-sm text-center ">
            &copy; 2026 AERON. A fictional brand. A real sense of adventure.
          </span>
          <ul className="text-center md:flex md:gap-3">
            <li>
              <a href="#">Discover</a>
            </li>
            <li>
              <a href="#">
                Find your drone <FontAwesomeIcon icon={faLongArrowAltUp} />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default Footer;
