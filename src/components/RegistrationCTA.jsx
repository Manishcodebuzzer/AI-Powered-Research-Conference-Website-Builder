import React from 'react'
import SectionTitle from './SectionTitle'
import Link from 'next/link';
const RegistrationCTA = () => {
    const categories = [
        { name: "Students", fee: "$100" },
        { name: "Research Scholars", fee: "$120" },
        { name: "Faculty", fee: "$150" },
        { name: "Industry Professionals", fee: "$200" }
      ];
  return (
    <section className="py-20 px-6 bg-gray-100 ">

    <SectionTitle
      title="Registration"
      subtitle="Join the conference by registering under the appropriate category"
    />

    <div className="max-w-6xl mx-auto mt-15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-6">

      {categories.map((item, index) => (
        <div
          key={index}
          className="border p-6 rounded-lg text-center shadow hover:shadow-lg transition bg-amber-50"
        >
          <h3 className="font-bold text-xl">{item.name}</h3>

          <p className="text-2xl font-bold text-blue-600 mt-3">
            {item.fee}
          </p>
          <Link href={`/register?type=${item.name}`}>
          <button className="mt-4 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Register
          </button>
          </Link>
         
        </div>
      ))}

    </div>

  </section>
  )
}

export default RegistrationCTA
