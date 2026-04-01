"use client"
import React from 'react'
import { useSearchParams } from 'next/navigation'
const page = () => {

  const searchParams = useSearchParams()
  const category = searchParams.get("type") || ""

  const prices = {
    Students: "$100",
    "Research Scholars": "$120",
    Faculty: "$150",
    "Industry Professionals": "$200"
  }

  const price = prices[category] || ""
  return (
    <section className="py-20 px-6 bg-gray-50 min-h-screen flex items-center">

    <div className="max-w-md mx-auto w-full bg-white p-8 rounded-lg shadow">

      <h2 className="text-2xl font-bold text-center mb-6">
        Conference Payment
      </h2>

      <div className="mb-4">
        <label className="block text-gray-600 mb-1">
          Registration Category
        </label>

        <input
          type="text"
          value={category}
          readOnly
          className="w-full border p-3 rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-600 mb-1">
          Amount to Pay
        </label>

        <input
          type="text"
          value={price}
          readOnly
          className="w-full border p-3 rounded-lg bg-gray-100"
        />
      </div>

      <div className="mb-6">

        <label className="block text-gray-600 mb-2">
          Select Payment Method
        </label>

        <select className="w-full border p-3 rounded-lg">

          <option>UPI</option>
          <option>Credit Card</option>
          <option>Debit Card</option>
          <option>Net Banking</option>

        </select>

      </div>

      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
        Pay Now
      </button>

    </div>

  </section>
  )
}

export default page
