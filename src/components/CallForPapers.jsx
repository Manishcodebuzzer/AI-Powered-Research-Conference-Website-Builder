"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const CallForPapers = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cfpData");
      const parsed = stored ? JSON.parse(stored) : null;
      setData(parsed);
    } catch (err) {
      console.log("Error loading CFP data");
    }
  }, []);

  if (!data) {
    return (
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center">Call For Papers</h2>
        <p className="text-center text-gray-500 mt-10">
          No CFP data added yet.
        </p>
      </section>
    );
  }

  const topics = data.topics
    ? data.topics.split(",").map((t) => t.trim())
    : [];

  return (
    <section className="py-20 px-6 bg-gray-50">

      <h2 className="text-3xl font-bold text-center">Call For Papers</h2>
      <p className="text-center text-gray-600 mt-2">
        Researchers, academicians, and industry professionals are invited to submit their original research contributions.
      </p>


      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {topics.map((topic, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-lg shadow text-center hover:shadow-lg transition"
          >
            <p className="font-semibold">{topic}</p>
          </div>
        ))}
      </div>


      <div className="max-w-5xl mx-auto mt-16 space-y-6 text-gray-700">

        <div>
          <h3 className="text-xl font-semibold mb-2">Submission Guidelines</h3>
          <p>{data.guidelines || "No guidelines added."}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Formatting Template</h3>
          {data.templateLink ? (
            <a
              href={data.templateLink}
              target="_blank"
              className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Download Paper Template
            </a>
          ) : (
            <p>No template link provided.</p>
          )}
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Review Process</h3>
          <p>{data.review || "No review process added."}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Plagiarism Policy</h3>
          <p>{data.plagiarism || "No plagiarism policy added."}</p>
        </div>

      </div>

      {/* Submit Button */}
      <div className="text-center mt-12">
        <Link href="/submission">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700">
            Submit Paper
          </button>
        </Link>
      </div>

    </section>
  );
};

export default CallForPapers;
