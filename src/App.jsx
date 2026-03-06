import { useState, useRef } from "react";

import Navbar from "./navbar.jsx";
import Enscript from "./Enscript.jsx";
import Home from "./Home.jsx";
import Symmetric from "./Symmetric.jsx";
import RSAApp from "./Symmetric.jsx";
import AffineCipher from "./AffubeChiper.jsx";
import Transposition from "./Transposition.jsx";
function App() {
  const [count, setCount] = useState(0);
  const encryptRef = useRef(null); // points to Enscript section
  const learnRef = useRef(null); // points to cards section in Home

  const scrollToEncrypt = () => {
    encryptRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToLearn = () => {
    learnRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="bg-black min-h-screen w-full">
        <Navbar
        scrollToEncrypt={scrollToEncrypt}
        scrollToLearn={scrollToLearn}
         />
        <Home
          scrollToEncrypt={scrollToEncrypt}
          scrollToLearn={scrollToLearn}
          learnRef={learnRef}
        />
        <div ref={encryptRef}>
          <Enscript />
        </div>
        
        <AffineCipher />
        <Transposition />
        <RSAApp />
      </div>
    </>
  );
}

export default App;
