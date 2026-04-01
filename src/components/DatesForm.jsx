"use client";

import React, { useState,useEffect} from "react";

const DatesForm = () => {

  const [dates, setDates] = useState({
    submission: "",
    notification: "",
    cameraReady: "",
    registration: "",
    conferenceStart: "",
    conferenceEnd: ""
  });

  const handleChange = (e) => {
    setDates({
      ...dates,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("datesData", JSON.stringify(dates));
    alert("Important Dates Saved!");
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 flex w-50 px-5 py-2 rounded-2xl">
        Important Dates
      </h3>

      <div className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">
            Paper Submission Deadline
          </label>
          <input
            type="date"
            name="submission"
            value={dates.submission}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Notification of Acceptance
          </label>
          <input
            type="date"
            name="notification"
            value={dates.notification}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Camera Ready Submission
          </label>
          <input
            type="date"
            name="cameraReady"
            value={dates.cameraReady}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Registration Deadline
          </label>
          <input
            type="date"
            name="registration"
            value={dates.registration}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Conference Start Date
          </label>
          <input
            type="date"
            name="conferenceStart"
            value={dates.conferenceStart}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Conference End Date
          </label>
          <input
            type="date"
            name="conferenceEnd"
            value={dates.conferenceEnd}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

      </div>

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Dates
      </button>

    </div>
  );
};

export default DatesForm;