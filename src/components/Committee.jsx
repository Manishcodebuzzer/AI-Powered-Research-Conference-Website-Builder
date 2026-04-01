"use client";
import React, { useEffect, useState } from "react";
import SectionTitle from "@/components/SectionTitle";

const Committee = () => {

  const [members, setMembers] = useState([]);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("committeeData") || "[]");
      setMembers(data);
    } catch (err) {
      console.log("Error loading committee data");
    }
  }, []);

  return (
    <section className="py-20 px-6 bg-gray-100">

      <div className="max-w-6xl mx-auto">

        <SectionTitle
          title="Conference Committee"
          subtitle="Meet the team organizing the conference"
        />

        {members.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No committee members added yet.
          </p>
        ) : (

          <div className="grid md:grid-cols-3 gap-8 mt-10">

            {members.map((member, index) => (
              <div
                key={index}
                className="p-6 border rounded-xl shadow-sm bg-amber-50 text-center"
              >

                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 mx-auto rounded-full object-cover mb-4"
                  />
                ) : (
                  <div className="w-20 h-20 mx-auto rounded-full bg-gray-300 mb-4"></div>
                )}

                <h3 className="text-xl font-semibold">
                  {member.role || "Role"}
                </h3>

                <p className="text-gray-600 mt-2">
                  {member.name || "Name"}
                </p>

                <p className="text-sm text-gray-500">
                  {member.designation || "Designation"}
                </p>

              </div>
            ))}

          </div>

        )}

      </div>

    </section>
  );
};

export default Committee;