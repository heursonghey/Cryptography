import React from "react";
import { FaAddressBook } from "react-icons/fa";
import { AiOutlineCompass } from "react-icons/ai";
import { AiOutlineSafety } from "react-icons/ai";
import { LuBookOpen } from "react-icons/lu";

export default function Navbar({scrollToEncrypt, scrollToLearn}) {
  return (
    <nav className="  bg-black   shadow-lg shadow-teal-500/50 fixed w-full z-20 top-0 start-0 border border-teal-400   ">
      <div className=" flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="" className="flex  ml-40 items-center space-x-3 rtl:space-x-reverse">
          <AiOutlineSafety className="text-4xl text-teal-400 "/>

          <span className="text-white  text-xl self-center font-semibold whitespace-nowrap">
            CryptoTool
            
          </span>
          
        </a>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-width="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border  border-default rounded-base md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 ">
            <li className="flex gap-2 p-2  ">
              <LuBookOpen className="text-white  text-xl " />
              <div
                onclick={scrollToLearn}
                className="block py-2 px-3 text-white   rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
              >
                Learn
              </div>
            </li>
            <li>
             <button className="bg-teal-400 p-2 rounded-lg flex items-center space-x-2 font-normal">
              <AiOutlineCompass />

               <div
                onlick={scrollToEncrypt}
                className="block py-2 px-3text-black    rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
              >
               Encrypt
              </div>
             </button>
            </li>
            
          </ul>
        </div>
      </div>
    </nav>
  );
}
