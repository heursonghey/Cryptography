import React, { useRef } from "react";
import { CiLock } from "react-icons/ci";
import { LuPencilLine } from "react-icons/lu";
import { AiOutlineSafety } from "react-icons/ai";
import { MdLockOutline } from "react-icons/md";
import { PiPlanetBold } from "react-icons/pi";
import { MdStorage } from "react-icons/md";
import { MdOutlineVpnKey } from "react-icons/md";
import { LuFileChartColumn } from "react-icons/lu";

export default function Home({ learnRef, scrollToEncrypt, scrollToLearn }) {
  // const encryptRef = useRef(null);
  // const learnRef = useRef(null);

  // const scrollToEncrypt = () => {
  //   encryptRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  // const scrollToLearn = () => {
  //   learnRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  return (
    <div>
      <div className="bg-black min-h-screen w-full">
        <div className="flex justify-center items-center pt-30">
          <button className="text-white animate-bounce rounded-lg border  border-gray-600 flex items-center space-x-2 font-normal mt-20  ">
            <div className="text-gray-600 py-1 px-3  flex items-center gap-4  ">
              <CiLock className="text-teal-400  text-2xl " />
              Secure Encryption Tool
            </div>
          </button>
        </div>
        <div>
          <h1 className="text-6xl text-white font-bold text-center mt-10 pt-10">
            Master the Art of
          </h1>
          <h1 className="text-6xl text-teal-400 text-shadow-teal-400  text-shadow-lg/30 font-bold text-center  ">
            CryptoTool
          </h1>

          <p className="text-center text-gray-400 mt-4  text-lg">
            Huer Songhey ,Sorn Linda ,Sroeun Sothearith ,Salin David, Sari
            Sankou, En Darahul
          </p>
          <p className="text-center text-gray-400   text-lg">
            algorithms protect your data and explore the fascinating world of
            secure communication.
          </p>
          <p></p>
        </div>
        <div className="flex justify-center gap-10 mt-10">
          <div>
            <button
              onClick={scrollToEncrypt}
              className="bg-teal-500 animate-bounce shadow-lg shadow-cyan-500/50 py-4  flex gap-5  px-8 rounded-lg text-black font-semibold"
            >
              <LuPencilLine className="text-xl" />
              Start Encrypting
            </button>
          </div>
          <div ref={learnRef}>
            <button
              onClick={scrollToLearn}
              className="border border-round flex gap-4 animate-bounce border-teal-400 py-4   shadow-lg shadow-cyan-500/50 px-10 rounded-lg text-white font-semibold"
            >
              <AiOutlineSafety className="text-xl " />
              Learn More
            </button>
          </div>
        </div>
        <div>
          <div className=" ">
            <div className="flex text-center justify-center items-center gap-4 mt-20">
              <h1 className="text-4xl text-white font-bold text-center ">
                Understanding
              </h1>
              <h1 className="text-4xl    text-teal-400 text-shadow-teal-400  text-shadow-lg/30 font-bold text-center  ">
                Cryptography
              </h1>
            </div>
            <p className="text-gray-400 text-center mt-4  text-lg">
              From ancient ciphers to modern encryption standards, cryptography
              has evolved to become the backbone of digital security.
            </p>
          </div>
        </div>

        <div ref={learnRef}>
          <div className="grid grid-cols-3 justify-center mx-50  gap-40 mt-30">
            {/* card1 */}
            <div className=" ">
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <AiOutlineSafety className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  What is Cryptography?
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Cryptography is the practice of securing communication by
                  transforming readable data (plaintext) into an unreadable
                  format (ciphertext) using mathematical algorithms and keys.
                </p>
              </button>
            </div>
            {/* card2 */}
            <div>
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <MdLockOutline className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  How Does It Work?
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Using encryption algorithms, data is scrambled with a secret
                  key. Only those with the correct key can decrypt and read the
                  original message, ensuring confidentiality.
                </p>
              </button>
            </div>
            {/* card3 */}
            <div>
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <PiPlanetBold className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  Online Security
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Every time you visit HTTPS websites, make online payments, or
                  send encrypted messages, cryptography protects your data from
                  eavesdroppers.
                </p>
              </button>
            </div>
            {/* card4 */}
          </div>
          {/* card in row 2  */}
          <div className="grid grid-cols-3 justify-center mx-50  gap-40 mt-20">
            {/* card1 */}
            <div className=" ">
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <MdStorage className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  Data Storage
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Companies encrypt sensitive data at rest - passwords,
                  financial records, and personal information are all protected
                  using cryptographic methods.
                </p>
              </button>
            </div>
            {/* card2 */}
            <div>
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <MdOutlineVpnKey className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  Authentication
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Digital signatures and certificates use cryptography to verify
                  identities, ensuring you're communicating with the right
                  person or service.
                </p>
              </button>
            </div>
            {/* card3 */}
            <div>
              <button className="  w-100 h-60 rounded-2xl border border-teal-400/30 bg-gradient-to-br from-[#0B0F14] to-[#0E1621] p-6 shadow-lg shadow-teal-500/10">
                <LuFileChartColumn className="h-12 w-12 text-teal-300 bg-teal-900  p-2 rounded-xl mb-2 " />

                <h3 className="mb-3 text-left text-xl font-semibold text-slate-100 ">
                  Data Integrity
                </h3>
                <p className="  text-left text-sm leading-relaxed text-slate-400 ">
                  Hash functions ensure data hasn't been tampered with. Any
                  modification to the original data produces a completely
                  different hash value.
                </p>
              </button>
            </div>
            {/* card4 */}
           
          </div>
        </div>
      </div>
    </div>
  );
}
