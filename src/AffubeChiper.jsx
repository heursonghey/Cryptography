import React, { useState } from "react";

export default function AffineCipher() {
  const [text, setText] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");

  const gcd = (x, y) => {
    while (y !== 0) {
      [x, y] = [y, x % y];
    }
    return x;
  };

  const modInverse = (a, m) => {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
      if ((a * x) % m === 1) return x;
    }
    return null;
  };

  const encrypt = () => {
    const keyA = parseInt(a);
    const keyB = parseInt(b);

    if (gcd(keyA, 26) !== 1) {
      setResult("Error: 'a' must be coprime with 26.");
      return;
    }

    let output = "";
    for (let char of text) {
      if (/[a-zA-Z]/.test(char)) {
        const base = char === char.toUpperCase() ? 65 : 97;
        const x = char.charCodeAt(0) - base;
        const encrypted = (keyA * x + keyB) % 26;
        output += String.fromCharCode(encrypted + base);
      } else {
        output += char;
      }
    }
    setResult(output);
  };

  const decrypt = () => {
    const keyA = parseInt(a);
    const keyB = parseInt(b);

    if (gcd(keyA, 26) !== 1) {
      setResult("Error: 'a' must be coprime with 26.");
      return;
    }

    const aInv = modInverse(keyA, 26);
    if (!aInv) {
      setResult("Error: No modular inverse for this 'a'.");
      return;
    }

    let output = "";
    for (let char of text) {
      if (/[a-zA-Z]/.test(char)) {
        const base = char === char.toUpperCase() ? 65 : 97;
        const x = char.charCodeAt(0) - base;
        const decrypted = (aInv * (x - keyB + 26)) % 26;
        output += String.fromCharCode(decrypted + base);
      } else {
        output += char;
      }
    }
    setResult(output);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center  p-6">
      <div className="  text-teal-400 border border-teal-400       text-shadow-lg/30  shadow-lg shadow-cyan-500  rounded-2xl p-8 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Affine Cipher Demo
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter plain text or cipher text..."
          className="w-full p-3 border rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="number"
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="Key a"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="number"
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Key b"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex gap-4 mb-4">
          <button
            onClick={encrypt}
            className="flex-1 bg-teal-400 hover:bg-blue-600 text-black py-2 rounded-xl transition"
          >
            Encrypt
          </button>
          <button
            onClick={decrypt}
            className="flex-1 bg-teal-600 hover:bg-red-600 text-white py-2 rounded-xl transition"
          >
            Decrypt
          </button>
        </div>

        <div className="text-teal-400 text-shadow-teal-400  text-shadow-lg/30 p-4 rounded-xl border">
          <h2 className="font-semibold mb-2">Result:</h2>
          <p className="break-words">{result}</p>
        </div>
      </div>
    </div>
  );
}
