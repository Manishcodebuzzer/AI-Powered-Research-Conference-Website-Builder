"use client";
import React, { useState } from "react";

const BasicInfoForm = () => {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [objectives, setObjectives] = useState([""]);

  const addObjective = () => setObjectives([...objectives, ""]);

  const removeObjective = (index) => {
    const updated = objectives.filter((_, i) => i !== index);
    setObjectives(updated);
  };

  const handleObjectiveChange = (index, value) => {
    const updated = [...objectives];
    updated[index] = value;
    setObjectives(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const basicInfo = {
      title,
      subtitle,
      description,
      objectives,
    };
    localStorage.setItem("basicInfoData", JSON.stringify(basicInfo));
    alert("Basic info saved!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" bg-white rounded shadow space-y-6"
    >
      <h2 className="text-xl font-semibold mb-5 bg-gray-100 flex w-65 px-5 py-2 rounded-2xl">Basic Conference Info</h2>

      <div>
        <label className="block font-semibold mb-1">Title</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Conference Title"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Subtitle</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Conference Subtitle"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Description</label>
        <textarea
          className="w-full border px-3 py-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Conference Description"
          rows={4}
        />
      </div>

      <div>
        <label className="block font-semibold mb-2">Objectives</label>
        {objectives.map((obj, index) => (
          <div key={index} className="flex items-center mb-2 space-x-2">
            <input
              type="text"
              className="flex-1 border px-3 py-2 rounded"
              value={obj}
              onChange={(e) => handleObjectiveChange(index, e.target.value)}
              placeholder={`Objective ${index + 1}`}
            />
            {objectives.length > 1 && (
              <button
                type="button"
                onClick={() => removeObjective(index)}
                className="text-red-500 font-bold"
              >
                X
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addObjective}
          className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
        >
          Add Objective
        </button>
      </div>

      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded"
      >
        Save
      </button>
    </form>
  );
};
export default BasicInfoForm;