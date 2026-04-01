"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

const Hero = () => {

  const [hero, setHero] = useState(null);
  const [design, setDesign] = useState(null);

  useEffect(() => {
    try {
      const storedHero = localStorage.getItem("heroData");
      if (storedHero) {
        setHero(JSON.parse(storedHero));
      }

      const storedDesign = localStorage.getItem("designData");
      if (storedDesign) {
        const parsed = JSON.parse(storedDesign);

        setDesign({
          primaryColor: parsed.primaryColor || "#2563eb",
          backgroundType: parsed.backgroundType || "color",
          backgroundValue: parsed.backgroundValue || "#ffffff",
          font: parsed.font || "Poppins"
        });
      }
    } catch (err) {
      console.log("Error loading data");
    }
  }, []);

  return (
    <section
      className="text-white text-center py-24 bg-cover bg-center"
      style={{
        backgroundImage:
          design?.backgroundType === "image"
            ? `url(${design?.backgroundValue})`
            : "none",

        backgroundColor:
          design?.backgroundType === "color"
            ? design?.backgroundValue
            : "transparent",

        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",

        fontFamily: design?.font || "Poppins"
      }}
    >

      <div className="bg-black/30 py-24">

        <h1
          className="text-5xl font-bold"
          style={{ color: design?.primaryColor || "white" }}
        >
          {hero?.title || "International Conference on AI"}
        </h1>

        <p className="text-xl mt-4">
          {hero?.shortName || "ICAI 2026"}
        </p>

        <p className="mt-6 max-w-xl mx-auto">
          {hero?.tagline || "Advancing Artificial Intelligence Research"}
        </p>

        <p className="mt-4">
          📅 {hero?.dates || "March 15 – 17, 2026"}
        </p>

        <p>
          {hero?.location || "New Delhi, India"}
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link href="/submission">
            <button className="bg-slate-600 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-2xl">
              Submit Paper
            </button>
          </Link>

          <Link href="/register">
            <button className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-2xl">
              Register
            </button>
          </Link>
        </div>

      </div>

    </section>
  );
};

export default Hero;
// "use client";

// import Link from "next/link";
// import React, { useEffect, useState } from "react";

// const Hero = () => {

//   const [hero, setHero] = useState(null);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("heroData"));
//     if (data) setHero(data);
//   }, []);

//   return (
//     <section className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-center py-24">

//       <h1 className="text-5xl font-bold">
//         {hero?.title || "International Conference on AI"}
//       </h1>

//       <p className="text-xl mt-4">
//         {hero?.shortName || "ICAI 2026"}
//       </p>

//       <p className="mt-6 max-w-xl mx-auto">
//         {hero?.tagline || "Advancing Artificial Intelligence Research"}
//       </p>

//       <p className="mt-4">
//         📅 {hero?.dates || "March 15 – 17, 2026"}
//       </p>

//       <p>
//         {hero?.location || "New Delhi, India"}
//       </p>

//       <div className="mt-8 flex justify-center gap-4">
//         <Link href="/submission">
//           <button className="bg-slate-600 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-2xl">
//             Submit Paper
//           </button>
//         </Link>

//         <Link href="/register">
//           <button className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-2xl">
//             Register
//           </button>
//         </Link>
//       </div>

//     </section>
//   );
// };

// export default Hero;
