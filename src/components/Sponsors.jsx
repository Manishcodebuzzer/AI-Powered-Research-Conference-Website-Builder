"use client";

import React, { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const Sponsors = () => {

  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("sponsorsData") || "[]");
      setSponsors(data);
    } catch (err) {
      console.log("Error loading sponsors");
    }
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-50">

      <SectionTitle
        title="Sponsors & Partners"
        subtitle="We thank our sponsors for supporting this conference"
      />

      {sponsors.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          No sponsors added yet.
        </p>
      ) : (

        <div className=" max-w-6xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">

          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="bg-white my-4 items-center py-8 rounded-lg shadow text-center"
            >

              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="h-16 mx-auto mb-4 object-contain"
              />

              <h3 className="font-semibold">{sponsor.name}</h3>

              <p className="text-sm text-gray-600">
                {sponsor.tier}
              </p>

            </div>
          ))}

        </div>
      )}

    </section>
  );
};

export default Sponsors;
