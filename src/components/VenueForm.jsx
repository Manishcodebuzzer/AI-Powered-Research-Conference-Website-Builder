"use client";

import React, { useState } from "react";

const VenueForm = () => {

  const [venue, setVenue] = useState({
    university: "",
    department: "",
    location: "",
    description: "",
    mapLink: ""
  });

  const handleChange = (e) => {
    setVenue({
      ...venue,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("venueData", JSON.stringify(venue));
    alert("Venue Data Saved!");
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 flex w-45 px-5 py-2 rounded-2xl">
        Venue Details
      </h3>

      <div className="space-y-4">

        <input
          type="text"
          name="university"
          placeholder="University Name"
          value={venue.university}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={venue.department}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="location"
          placeholder="Location (City, State, Country)"
          value={venue.location}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Venue Description"
          rows="4"
          value={venue.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        ></textarea>

        <input
          type="text"
          name="mapLink"
          placeholder="Google Maps Embed Link"
          value={venue.mapLink}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

      </div>

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Venue
      </button>

    </div>
  );
};

export default VenueForm;