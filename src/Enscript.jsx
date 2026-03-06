import React, { useState } from "react";

import { FaAddressBook } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { CiUnlock } from "react-icons/ci";
export default function Enscript() {
  const [result, setResult] = useState("");

  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [shift, setShift] = useState(1);
  const [mode, setMode] = useState("encrypt");
  const encryptText = (input, shiftAmount) => {
    return input
      .split("")
      .map((char) => {
        if (char >= "a" && char <= "z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 97 + shiftAmount) % 26) + 97,
          );
        }

        if (char >= "A" && char <= "Z") {
          return String.fromCharCode(
            ((char.charCodeAt(0) - 65 + shiftAmount) % 26) + 65,
          );
        }

        return char; // keep spaces and symbols unchanged
      })
      .join("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) {
      setError("Please enter text");
      return;
    }

    setError("");

    const shiftValue = mode === "encrypt" ? shift : -shift;

    const output = encryptText(text, shiftValue);

    setResult(output);
  };

  return (
    <div className="mt-10 pt-10  bg-black place-items-center width-full   p-8">
      <div className="flex text-center justify-center items-center gap-4 mt-20">
        <h1 className="text-4xl    text-teal-400 text-shadow-teal-400  text-shadow-lg/30 font-bold text-center  ">
          Classical 
        </h1>
        <h1 className="text-4xl text-white font-bold text-center ">Cryptography</h1>
      </div>
      <p className="text-gray-400  mt-4   text-lg">
        Enter your text and key to encrypt or decrypt your message
      </p>
      <div className="relative p-4  max-w-md w-full max-h-full">
        <div className="relative bg-neutral-primary-soft   w-100   border-teal-400      bg-gradient-to-br from-[#0B0F14] to-[#0E1621]  shadow-lg shadow-cyan-500 border  rounded-base  md:p-6">
          <div>
            <div className="flex justify-center gap-5 mt-10">
              <div>
                {/* MODE BUTTONS */}
                <button
                  type="button"
                  className={`py-3 px-8 rounded-lg font-semibold ${
                    mode === "encrypt"
                      ? "bg-teal-500 text-black"
                      : "border border-teal-400 text-white"
                  }`}
                  onClick={() => setMode("encrypt")}
                >
                  <CiLock className="text-xl" />
                  Encrypt
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setMode("decrypt")}
                  className={`py-3 px-10 rounded-lg font-semibold ${
                    mode === "decrypt"
                      ? "bg-teal-500 text-black"
                      : "border border-teal-400 text-white"
                  }`}
                >
                  <CiUnlock className="text-xl " />
                  Decrypt
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} action="#" className="pt-4 md:pt-6">
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block mb-2.5 text-sm font-medium text-heading"
              >
                Text
              </label>
              <input
                type="text"
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="bg-black border  text-white text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                placeholder="input text"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2.5 text-sm font-medium text-heading">
                Shift Number
              </label>
              <input
                type="number"
                value={shift}
                onChange={(e) => setShift(Number(e.target.value))}
                className="bg-black border text-white text-sm rounded-base block w-full px-3 py-2.5"
                placeholder="Enter shift number"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block mb-2.5 text-sm font-medium text-teal-500 "
              >
                Result
              </label>
              <div className=" p-3  rounded-2xl bg-teal-400 text-black shadow-lg shadow-cyan-500/50">
                <p className=" text-shadow-lg/20    ">{result}</p>
              </div>
            </div>
            <div className="flex items-start my-6"></div>
            <button
              type="submit"
              className="text-white  bg-teal-600 box-border border border-transparent hover:bg-teal-900 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3"
            >
              Submit
            </button>
            <div className="text-sm font-medium text-body">
              want to see in Description?{" "}
              <a href="#" className="text-teal-200 hover:underline">
                Description
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
