"use client";

import React, { useEffect, useState } from "react";
import SectionTitle from "@/components/SectionTitle";

const Speakers = () => {

  const [members, setMembers] = useState([]);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("speakersData") || "[]");
      setMembers(data);
    } catch (err) {
      console.log("Error loading speakers data");
    }
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-50">

      <SectionTitle
        title="Speakers"
        subtitle="Meet our distinguished Speakers"
      />

      {members.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          No members added yet.
        </p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12 max-w-6xl mx-auto ">

          {members.map((member, index) => (
            <div
              key={index}
              className="bg-gray-200 p-6 rounded-xl shadow hover:shadow-lg text-center transition"
            >

              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
                />
              ) : (
                <div className="w-24 h-24 mx-auto rounded-full  bg-gray-300 mb-4"></div>
              )}

              <h3 className="text-lg font-semibold">
                {member.name || "No Name"}
              </h3>

              <p className="text-blue-600 text-sm font-bold mt-1">
                {member.role || "Role"}
              </p>

              <p className="text-gray-600 text-sm mt-2">
                {member.designation || "Designation"}
              </p>

            </div>
          ))}

        </div>
      )}

    </section>
  );
};

export default Speakers;
