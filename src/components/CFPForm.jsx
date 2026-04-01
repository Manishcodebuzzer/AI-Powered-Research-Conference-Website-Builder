"use client";

import React, { useState, useEffect } from "react";

const CFPForm = () => {

  const [data, setData] = useState({
    topics: "",
    guidelines: "",
    templateLink: "",
    review: "",
    plagiarism: ""
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cfpData");
      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (err) {
      console.log("Error loading CFP data");
    }
  }, []);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value

    });
  };

  const handleSave = () => {
    localStorage.setItem("cfpData", JSON.stringify(data));
    alert("CFP Data Saved!");
    // localStorage.removeItem("cfpData");
    setData({
      topics: "",
      guidelines: "",
      templateLink: "",
      review: "",
      plagiarism: ""
    });
  };
  const handleClear = () => {
    localStorage.removeItem("cfpData");
    setData({
      topics: "",
      guidelines: "",
      templateLink: "",
      review: "",
      plagiarism: ""
    });
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Call For Papers (CFP)
      </h3>

      <div className="space-y-4">


        <div>
          <label className="block font-medium mb-1">
            Topics (comma separated)
          </label>
          <input
            type="text"
            name="topics"
            value={data.topics}
            onChange={handleChange}
            placeholder="AI, ML, IoT, Robotics..."
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Submission Guidelines
          </label>
          <textarea
            name="guidelines"
            value={data.guidelines}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Template Link
          </label>
          <input
            type="text"
            name="templateLink"
            value={data.templateLink}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Review Process
          </label>
          <textarea
            name="review"
            value={data.review}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Plagiarism Policy
          </label>
          <textarea
            name="plagiarism"
            value={data.plagiarism}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />
        </div>

      </div>
      <button
     onClick={handleClear}
     className="mt-4 flex bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
      >
      Clear Data
     </button>

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save CFP Data
      </button>

    </div>
  );
};

export default CFPForm;