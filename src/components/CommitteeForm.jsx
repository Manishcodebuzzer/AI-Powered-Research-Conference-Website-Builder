"use client";

import React, { useState, useEffect } from "react";

const CommitteeForm = () => {

  const [members, setMembers] = useState([
    { role: "", name: "", designation: "", image: "" }
  ]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("committeeData");
      if (stored) {
        setMembers(JSON.parse(stored));
      }
    } catch (err) {
      console.log("Error loading committee data");
    }
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const handleImage = (index, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = [...members];
      updated[index].image = reader.result;
      setMembers(updated);
    };
    if (file) reader.readAsDataURL(file);
  };

  const addMember = () => {
    setMembers([
      ...members,
      { role: "", name: "", designation: "", image: "" }
    ]);
  };

  const removeMember = (index) => {
    const updated = members.filter((_, i) => i !== index);
    setMembers(updated);
    localStorage.setItem("committeeData", JSON.stringify(updated));
  };

  const handleSave = () => {
    localStorage.setItem("committeeData", JSON.stringify(members));
    alert("Committee Data Saved!");
  };

  return (
    <div>

      <h3 className="text-xl font-semibold mb-5 bg-gray-100 px-5 py-2 rounded-xl w-fit">
        Manage Committee
      </h3>

      <div className="space-y-6">

        {members.map((member, index) => (
          <div
            key={index}
            className="border p-4 rounded-lg space-y-3 bg-white shadow"
          >
            {member.image && (
              <img
                src={member.image}
                alt="member"
                className="w-20 h-20 rounded-full object-cover"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImage(index, e.target.files[0])}
              className="w-full"
            />

            <input
              type="text"
              placeholder="Role (Chief Patron / Chair / Speaker)"
              value={member.role}
              onChange={(e) => handleChange(index, "role", e.target.value)}
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Name (Dr. John Smith)"
              value={member.name}
              onChange={(e) => handleChange(index, "name", e.target.value)}
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Designation (Vice Chancellor, ABC University)"
              value={member.designation}
              onChange={(e) =>
                handleChange(index, "designation", e.target.value)
              }
              className="w-full border p-2 rounded"
            />

            <button
              onClick={() => removeMember(index)}
              className="bg-red-600 text-white px-3 py-1 rounded text-sm"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <button
        onClick={addMember}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        + Add Member
      </button>

      <br />

      <button
        onClick={handleSave}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Save Committee
      </button>

    </div>
  );
};

export default CommitteeForm;