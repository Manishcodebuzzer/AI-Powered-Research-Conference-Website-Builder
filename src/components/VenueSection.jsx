"use client";

import React, { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const VenueSection = () => {

  const [venue, setVenue] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("venueData"));
    if (data) setVenue(data);
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-50">

      <SectionTitle
        title="Conference Venue"
        subtitle="Join us at our beautiful conference location"
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mt-12">

        {!venue ? (
          <p className="text-center text-gray-500 col-span-2">
            No venue data added yet.
          </p>
        ) : (
          <>
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                {venue.university}
              </h3>

              <p className="text-gray-600 mb-3">
                {venue.department}
              </p>

              <p className="text-gray-600 mb-3">
                {venue.location}
              </p>

              <p className="text-gray-600 mt-6">
                {venue.description}
              </p>
            </div>

            <div className="w-full h-[350px] rounded-lg overflow-hidden shadow">
              <iframe
                src={venue.mapLink || "https://maps.google.com/maps?q=siliguri&output=embed"}
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>
          </>
        )}

      </div>

    </section>
  );
};

export default VenueSection
