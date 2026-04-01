"use client";

import React, { useState, useEffect } from "react";

const HeroForm = () => {

  const [hero, setHero] = useState({
    title: "",
    shortName: "",
    tagline: "",
    dates: "",
    location: ""
  });

  const [design, setDesign] = useState({
    primaryColor: "#2563eb",
    backgroundType: "color",
    backgroundValue: "#ffffff",
    font: "Poppins"
  });

  // Load saved data
  useEffect(() => {
    try {
      const storedHero = localStorage.getItem("heroData");
      if (storedHero) {
        setHero(JSON.parse(storedHero));
      }

      const storedDesign = localStorage.getItem("designData");
      if (storedDesign) {
        setDesign(JSON.parse(storedDesign));
      }
    } catch (err) {
      console.log("Error loading data");
    }
  }, []);

  const handleChange = (e) => {
    setHero({
      ...hero,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("heroData", JSON.stringify(hero));
    localStorage.setItem("designData", JSON.stringify(design));
    alert("Hero + Design Updated!");
  };

  const handleReset = () => {
    localStorage.removeItem("heroData");
    localStorage.removeItem("designData");

    setHero({
      title: "",
      shortName: "",
      tagline: "",
      dates: "",
      location: ""
    });

    setDesign({
      primaryColor: "#2563eb",
      backgroundType: "color",
      backgroundValue: "#ffffff",
      font: "Poppins"
    });
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Manage Hero Section
      </h3>

      <div className="space-y-4">
        <input type="text" name="title" value={hero.title} onChange={handleChange} placeholder="Conference Title" className="w-full border p-3 rounded-lg" />
        <input type="text" name="shortName" value={hero.shortName} onChange={handleChange} placeholder="Short Name" className="w-full border p-3 rounded-lg" />
        <input type="text" name="tagline" value={hero.tagline} onChange={handleChange} placeholder="Tagline" className="w-full border p-3 rounded-lg" />
        <input type="text" name="dates" value={hero.dates} onChange={handleChange} placeholder="Dates" className="w-full border p-3 rounded-lg" />
        <input type="text" name="location" value={hero.location} onChange={handleChange} placeholder="Location" className="w-full border p-3 rounded-lg" />
      </div>

      {/* DESIGN SECTION */}
      <h3 className="text-xl font-semibold mt-8 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Design Settings
      </h3>

      <div className="space-y-4 mt-4">

        {/* Primary Color */}
        <div>
          <label>Primary Color</label>
          <input
            type="color"
            value={design.primaryColor}
            onChange={(e) =>
              setDesign({ ...design, primaryColor: e.target.value })
            }
            className="w-full h-12"
          />
        </div>

        {/* Background Type */}
        <div>
          <label>Background Type</label>
          <select
            value={design.backgroundType}
            onChange={(e) =>
              setDesign({ ...design, backgroundType: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          >
            <option value="color">Color</option>
            <option value="image">Image</option>
          </select>
        </div>

        {/* Conditional Input */}
        {design.backgroundType === "color" ? (
          <div>
            <label>Background Color</label>
            <input
              type="color"
              value={design.backgroundValue}
              onChange={(e) =>
                setDesign({ ...design, backgroundValue: e.target.value })
              }
              className="w-full h-12"
            />
          </div>
        ) : (
          <div>
            <label>Image URL</label>
            <input
              type="text"
              placeholder="Paste image URL"
              value={design.backgroundValue}
              onChange={(e) =>
                setDesign({ ...design, backgroundValue: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />
          </div>
        )}

        {/* Font */}
        <div>
          <label>Font</label>
          <select
            value={design.font}
            onChange={(e) =>
              setDesign({ ...design, font: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          >
            <option value="Poppins">Poppins</option>
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times New Roman</option>
          </select>
        </div>

      </div>

      {/* BUTTONS */}
      <button onClick={handleSave} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg">
        Save Hero + Design
      </button>

      <button onClick={handleReset} className="mt-3 ml-3 bg-red-500 text-white px-6 py-2 rounded-lg">
        Clear Data
      </button>

    </div>
  );
};

export default HeroForm;
// "use client";

// import React, { useState, useEffect } from "react";

// const HeroForm = () => {

//   const [hero, setHero] = useState({
//     title: "",
//     shortName: "",
//     tagline: "",
//     dates: "",
//     location: ""
//   });

//   useEffect(() => {
//     try {
//       const stored = localStorage.getItem("heroData");
//       if (stored) {
//         setHero(JSON.parse(stored));
//       }
//     } catch (err) {
//       console.log("Error loading hero data");
//     }
//   }, []);

//   const handleChange = (e) => {
//     setHero({
//       ...hero,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSave = () => {
//     localStorage.setItem("heroData", JSON.stringify(hero));
//     alert("Hero Section Updated!");
//   };

//   const handleReset = () => {
//     localStorage.removeItem("heroData");
//     setHero({
//       title: "",
//       shortName: "",
//       tagline: "",
//       dates: "",
//       location: ""
//     });
//   };

//   return (
//     <div>

//       <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
//         Manage Hero Section
//       </h3>

//       <div className="space-y-4">

//         <input
//           type="text"
//           name="title"
//           value={hero.title}
//           onChange={handleChange}
//           placeholder="Conference Title (International Conference on AI)"
//           className="w-full border p-3 rounded-lg"
//         />

//         <input
//           type="text"
//           name="shortName"
//           value={hero.shortName}
//           onChange={handleChange}
//           placeholder="Short Name (ICAI 2026)"
//           className="w-full border p-3 rounded-lg"
//         />

//         <input
//           type="text"
//           name="tagline"
//           value={hero.tagline}
//           onChange={handleChange}
//           placeholder="Tagline (Advancing AI Research)"
//           className="w-full border p-3 rounded-lg"
//         />

//         <input
//           type="text"
//           name="dates"
//           value={hero.dates}
//           onChange={handleChange}
//           placeholder="Dates (March 15 – 17, 2026)"
//           className="w-full border p-3 rounded-lg"
//         />

//         <input
//           type="text"
//           name="location"
//           value={hero.location}
//           onChange={handleChange}
//           placeholder="Location (New Delhi, India)"
//           className="w-full border p-3 rounded-lg"
//         />

//       </div>

//       <button
//         onClick={handleSave}
//         className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
//       >
//         Save Hero Data
//       </button>

//       <button
//         onClick={handleReset}
//         className="mt-3 ml-3 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
//       >
//         Clear Data
//       </button>

//     </div>
//   );
// };

// export default HeroForm;