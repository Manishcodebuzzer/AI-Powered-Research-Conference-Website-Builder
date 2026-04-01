"use client";

import React, { useState, useEffect } from "react";

const ContactForm = () => {

  const [contact, setContact] = useState({
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    website: ""
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("contactData");
      if (stored) {
        setContact(JSON.parse(stored));
      }
    } catch (err) {
      console.log("Error loading contact data");
    }
  }, []);

  const handleChange = (e) => {
    setContact({
      ...contact,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("contactData", JSON.stringify(contact));
    alert("Contact Details Saved!");
  };

  const handleReset = () => {
    setContact({
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "",
      website: ""
    });
    localStorage.removeItem("contactData");
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Manage Contact Info
      </h3>

      <div className="space-y-4">

        <input
          type="email"
          name="email"
          value={contact.email}
          onChange={handleChange}
          placeholder="Email (example@conference.com)"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="phone"
          value={contact.phone}
          onChange={handleChange}
          placeholder="Phone (+91 XXXXX XXXXX)"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="address"
          value={contact.address}
          onChange={handleChange}
          placeholder="Address (University / Venue)"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="city"
          value={contact.city}
          onChange={handleChange}
          placeholder="City"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="country"
          value={contact.country}
          onChange={handleChange}
          placeholder="Country"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="website"
          value={contact.website}
          onChange={handleChange}
          placeholder="Website URL"
          className="w-full border p-3 rounded-lg"
        />

      </div>

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Contact
      </button>

      <button
        onClick={handleReset}
        className="mt-3 ml-3 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
      >
        Clear Data
      </button>

    </div>
  );
};

export default ContactForm;