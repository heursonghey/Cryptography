import React, { useState } from "react";

export default function Transposition() {
  const [text, setText] = useState("");
  const [key, setKey] = useState("");
  const [result, setResult] = useState("");

  const encrypt = () => {
    if (!text || !key) {
      setResult("Please enter both text and key.");
      return;
    }

    const keyArray = key.split("").map(Number);
    const columns = key.length;
    const rows = Math.ceil(text.length / columns);

    // Create matrix
    let matrix = [];
    let index = 0;

    for (let r = 0; r < rows; r++) {
      let row = [];
      for (let c = 0; c < columns; c++) {
        row.push(text[index] || " ");
        index++;
      }
      matrix.push(row);
    }

    // Sort key with original positions
    let sortedKey = keyArray
      .map((num, i) => ({ num, i }))
      .sort((a, b) => a.num - b.num);

    let cipher = "";

    for (let k of sortedKey) {
      for (let r = 0; r < rows; r++) {
        cipher += matrix[r][k.i];
      }
    }

    setResult(cipher);
  };

  const decrypt = () => {
    if (!text || !key) {
      setResult("Please enter both text and key.");
      return;
    }

    const keyArray = key.split("").map(Number);
    const columns = key.length;
    const rows = Math.ceil(text.length / columns);

    let sortedKey = keyArray
      .map((num, i) => ({ num, i }))
      .sort((a, b) => a.num - b.num);

    let matrix = Array.from({ length: rows }, () =>
      Array(columns).fill("")
    );

    let index = 0;

    for (let k of sortedKey) {
      for (let r = 0; r < rows; r++) {
        matrix[r][k.i] = text[index] || " ";
        index++;
      }
    }

    let plain = "";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        plain += matrix[r][c];
      }
    }

    setResult(plain.trim());
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-white border border-teal-400       text-shadow-lg/30  shadow-lg shadow-cyan-500  shadow-xl rounded-2xl p-8 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Transposition Cipher Demo
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter plain text or cipher text..."
          className="w-full p-3 border rounded-xl mb-4 focus:ring-2 focus:ring-blue-400"
          rows={3}
        />

        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter numeric key (e.g. 45152)"
          className="w-full p-3 border rounded-xl mb-4 focus:ring-2 focus:ring-blue-400"
        />

        <div className="flex gap-4 mb-4">
          <button
            onClick={encrypt}
            className="flex-1 bg-teal-500 hover:bg-blue-600 text-black py-2 rounded-xl"
          >
            Encrypt
          </button>

          <button
            onClick={decrypt}
            className="flex-1 bg-teal-600 hover:bg-red-600 text-white py-2 rounded-xl"
          >
            Decrypt
          </button>
        </div>

        <div className="text-teal-400 border border-teal-400    p-4 rounded-xl">
          <h2 className="font-semibold mb-2">Result:</h2>
          <p className="break-words">{result}</p>
        </div>
      </div>
    </div>
  );
}