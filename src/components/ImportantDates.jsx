"use client";

import React, { useEffect, useState } from "react";

const ImportantDates = () => {
  const [dates, setDates] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("datesData");
      const data = stored ? JSON.parse(stored) : null;
      if (data) setDates(data);
    } catch (error) {
      console.error("Invalid JSON in localStorage");
    }
  }, []);

  if (!dates) {
    return (
      <section className="py-20 px-10 bg-gray-50">
        <h2 className="text-3xl font-bold text-center">Important Dates</h2>
        <p className="text-center text-gray-500 mt-10">
          No dates added yet.
        </p>
      </section>
    );
  }

  return (
    <section className="py-20 px-10 bg-gray-50">
      <h2 className="text-3xl font-bold text-center">Important Dates</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-10">

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Paper Submission Deadline</h3>
          <p className="text-gray-600 mt-2">{dates.submission}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Notification of Acceptance</h3>
          <p className="text-gray-600 mt-2">{dates.notification}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Camera Ready Submission</h3>
          <p className="text-gray-600 mt-2">{dates.cameraReady}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Registration Deadline</h3>
          <p className="text-gray-600 mt-2">{dates.registration}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Conference Start Date</h3>
          <p className="text-gray-600 mt-2">{dates.conferenceStart}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold">Conference End Date</h3>
          <p className="text-gray-600 mt-2">{dates.conferenceEnd}</p>
        </div>

      </div>
    </section>
  );
};

export default ImportantDates;
