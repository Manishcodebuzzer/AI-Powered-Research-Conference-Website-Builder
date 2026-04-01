"use client";
import React, { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const AboutSection = () => {
  const [basicInfo, setBasicInfo] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("basicInfoData");
      const data = stored ? JSON.parse(stored) : null;
      if (data) setBasicInfo(data);
    } catch (error) {
      console.error("Invalid JSON in localStorage");
    }
  }, []);

  if (!basicInfo) {
    return (
      <section className="py-20 px-6 bg-white">
        <p className="text-center text-gray-500">No information added yet.</p>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        <SectionTitle
          title={basicInfo.title}
          subtitle={basicInfo.subtitle}
        />

        <div className="mt-10 space-y-6 text-gray-600 leading-7">
          <p>{basicInfo.description}</p>
        </div>

        {basicInfo.objectives && basicInfo.objectives.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-semibold mb-6">

            </h3>

            <ul className="space-y-3 text-gray-600 list-disc ml-6">
              {basicInfo.objectives.map((obj, index) => (
                <li key={index}>{obj}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </section>
  );
};

export default AboutSection;
