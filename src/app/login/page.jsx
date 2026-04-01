"use client";
import React, { useState } from "react";
import SectionTitle from "@/components/SectionTitle";

const page = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login functionality will be connected to backend later.");
  };

  return (
    <section className="py-20 px-6 bg-gray-100 min-h-screen flex items-center">

      <div className="max-w-md mx-auto w-full bg-white p-8 rounded-lg shadow">

        <SectionTitle
          title="Login"
          subtitle="Access your conference account"
        />

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>

        </form>

      </div>

    </section>
  )
}
export default page
