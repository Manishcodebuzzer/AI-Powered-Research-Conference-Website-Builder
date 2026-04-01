"use client";

import React, { useState, useEffect } from "react";

const SponsorsForm = () => {

  const [sponsors, setSponsors] = useState([
    { name: "", tier: "", logo: "" }
  ]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sponsorsData");
      if (stored) {
        setSponsors(JSON.parse(stored));
      }
    } catch (err) {
      console.log("Error loading sponsors data");
    }
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...sponsors];
    updated[index][field] = value;
    setSponsors(updated);
  };

  const addSponsor = () => {
    setSponsors([
      ...sponsors,
      { name: "", tier: "", logo: "" }
    ]);
  };

  const removeSponsor = (index) => {
    const updated = sponsors.filter((_, i) => i !== index);
    setSponsors(updated);
    localStorage.setItem("sponsorsData", JSON.stringify(updated));
  };

  const handleSave = () => {
    localStorage.setItem("sponsorsData", JSON.stringify(sponsors));
    alert("Sponsors Saved!");
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Manage Sponsors
      </h3>

      <div className="space-y-6">

        {sponsors.map((sponsor, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg space-y-3 bg-white shadow"
          >

            {sponsor.logo && (
              <img
                src={sponsor.logo}
                alt="logo"
                className="h-16 object-contain"
              />
            )}

            <input
              type="text"
              placeholder="Logo Image URL"
              value={sponsor.logo}
              onChange={(e) =>
                handleChange(index, "logo", e.target.value)
              }
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Sponsor Name (Google, Microsoft...)"
              value={sponsor.name}
              onChange={(e) =>
                handleChange(index, "name", e.target.value)
              }
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Tier (Gold / Silver / Bronze)"
              value={sponsor.tier}
              onChange={(e) =>
                handleChange(index, "tier", e.target.value)
              }
              className="w-full border p-2 rounded"
            />

            <button
              onClick={() => removeSponsor(index)}
              className="bg-red-600 text-white px-3 py-1 rounded text-sm"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <button
        onClick={addSponsor}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        + Add Sponsor
      </button>

      <br />

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Sponsors
      </button>

    </div>
  );
};

export default SponsorsForm;