"use client";

import React, { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const Contact = () => {

  const [contact, setContact] = useState(null);

  const [name, setName] = useState("");
  const [emailMsg, setEmailMsg] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("contactData"));
      if (data) setContact(data);
    } catch (err) {
      console.log("Error loading contact data");
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(name, emailMsg, message);

    alert("Message sent successfully!");

    setName("");
    setEmailMsg("");
    setMessage("");
  };

  return (
    <section className="py-20 px-6 bg-white">

      <SectionTitle
        title="Contact Us"
        subtitle="For any queries regarding the conference"
      />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 mt-12">

        <div className="text-center p-8 border rounded-lg shadow hover:shadow-lg transition">

          <h3 className="text-xl font-semibold mb-4">
            Conference Secretariat
          </h3>

          {!contact ? (
            <p className="text-gray-500">
              No contact info available.
            </p>
          ) : (
            <>
              <p className="text-gray-600 mb-3">
                {contact.address || "Department of Computer Science"}
              </p>

              <p className="text-gray-600 mb-3">
                {contact.city}, {contact.country}
              </p>

              <p className="text-gray-600 mb-3">
                Email: {contact.email}
              </p>

              <p className="text-gray-600 mb-3">
                Phone: {contact.phone}
              </p>

              {contact.website && (
                <p className="text-blue-600 underline">
                  <a href={contact.website} target="_blank">
                    Visit Website
                  </a>
                </p>
              )}
            </>
          )}

        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="w-full border p-3 rounded-md"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={emailMsg}
            onChange={(e)=>setEmailMsg(e.target.value)}
            className="w-full border p-3 rounded-md"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
            className="w-full border p-3 rounded-md"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;

