import { useState, useMemo } from "react";

/* ============================= */
/*  LETTER ↔ NUMBER CONVERSION   */
/* ============================= */

// A=00 ... Z=25
const textToNumbers = (text) =>
  text
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .split("")
    .map((ch) => String(ch.charCodeAt(0) - 65).padStart(2, "0"))
    .join("");

const numbersToText = (numbers) =>
  numbers
    .match(/.{1,2}/g)
    ?.map((n) => String.fromCharCode(parseInt(n) + 65))
    .join("") || "";

/* ============================= */
/*  MATH UTILITIES               */
/* ============================= */

const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));

const modInverse = (e, phi) => {
  let [old_r, r] = [phi, e];
  let [old_s, s] = [1n, 0n];
  let [old_t, t] = [0n, 1n];

  while (r !== 0n) {
    const q = old_r / r;
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
    [old_t, t] = [t, old_t - q * t];
  }

  if (old_t < 0n) old_t += phi;
  return old_t;
};

// Fast modular exponentiation
const modPow = (base, exp, mod) => {
  base %= mod;
  let result = 1n;
  while (exp > 0n) {
    if (exp % 2n === 1n) result = (result * base) % mod;
    base = (base * base) % mod;
    exp /= 2n;
  }
  return result;
};

/* ============================= */
/*  RSA KEY GENERATION           */
/* ============================= */

const generateKeys = (p, q) => {
  const P = BigInt(p);
  const Q = BigInt(q);
  const n = P * Q;
  const phi = (P - 1n) * (Q - 1n);

  let e = 3n;
  while (gcd(e, phi) !== 1n) e += 2n;

  const d = modInverse(e, phi);

  return { n, phi, e, d };
};

/* ============================= */
/*  BLOCK HANDLING               */
/* ============================= */

const maxLettersPerBlock = (n) => {
  let k = 1;
  while (BigInt("25".repeat(k)) < n) k++;
  return k - 1;
};

const splitIntoBlocks = (numericStr, n) => {
  const k = maxLettersPerBlock(n);
  const digitsPerBlock = 2 * k;

  const blocks = [];
  for (let i = 0; i < numericStr.length; i += digitsPerBlock) {
    blocks.push(
      numericStr.substring(i, i + digitsPerBlock).padEnd(digitsPerBlock, "0")
    );
  }

  return { blocks, digitsPerBlock };
};

/* ============================= */
/*  MAIN COMPONENT               */
/* ============================= */

export default function RSAApp() {
  const [message, setMessage] = useState("HELLO");
  const [pVal, setPVal] = useState(43);
  const [qVal, setQVal] = useState(59);

  const keys = useMemo(() => generateKeys(pVal, qVal), [pVal, qVal]);

  const steps = useMemo(() => {
    const cleanMsg = message.toUpperCase().replace(/[^A-Z]/g, "");
    if (!cleanMsg) return null;

    const numericStr = textToNumbers(cleanMsg);

    const { blocks, digitsPerBlock } = splitIntoBlocks(
      numericStr,
      keys.n
    );

    const cipherBlocks = blocks.map((b) =>
      modPow(BigInt(b), keys.e, keys.n)
    );

    const decryptedBlocks = cipherBlocks.map((c) =>
      modPow(c, keys.d, keys.n)
        .toString()
        .padStart(digitsPerBlock, "0")
    );

    const decryptedText = numbersToText(
      decryptedBlocks.join("").substring(0, numericStr.length)
    );

    return {
      cleanMsg,
      numericStr,
      blocks,
      cipherBlocks,
      decryptedBlocks,
      decryptedText,
    };
  }, [message, keys]);

  return (
    <div className="p-10 bg-black min-h-screen  text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold text-teal-400 mb-6">
        RSA Cryptography Demo
      </h1>

     <div className="w-100 relative bg-neutral-primary-soft border-teal-400      bg-gradient-to-br from-[#0B0F14] to-[#0E1621]  shadow-lg shadow-cyan-500 border  rounded-base  md:p-6">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="p-2 rounded-xl border bg-gray-800 mb-4 w-full"
        placeholder="Enter text"
      />

      <div className="flex gap-4 mb-6">
        p
        <input
          type="number"
          value={pVal}
          onChange={(e) => setPVal(Number(e.target.value))}
          className="p-2 w-40  border-teal-400 rounded-2xl bg-gray-800"
        />
        q
        <input
          type="number"
          value={qVal}
          onChange={(e) => setQVal(Number(e.target.value))}
          className="p-2 w-35 rounded-2xl bg-gray-800"
        />
      </div>

      {steps && (
        <div className="space-y-4">
          <div>
            <b>1. Letters → Numbers:</b>
            <p>{steps.numericStr}</p>
          </div>

          <div>
            <b>2️. Blocks:</b>
            <p>{steps.blocks.join(" | ")}</p>
          </div>

          <div>
            <b>3️. Ciphertext:</b>
            <p>{steps.cipherBlocks.map((c) => c.toString()).join(" | ")}</p>
          </div>

          <div>
            <b>4️. Decrypted Blocks:</b>
            <p>{steps.decryptedBlocks.join(" | ")}</p>
          </div>

          <div>
            <b>5️. Final Text:</b>
            <p className="text-teal-400 font-bold">
              {steps.decryptedText}
            </p>

            {steps.decryptedText === steps.cleanMsg ? (
              <p className="text-green-400">✓ Successfully decrypted</p>
            ) : (
              <p className="text-red-400">✗ Decryption mismatch</p>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}