"use client"
import React from 'react'
import SectionTitle from '@/components/SectionTitle'
import Link from 'next/link'

const page = () => {
 
  const stats = [
    { title: "Total Submissions", value: 45 },
    { title: "Accepted Papers", value: 12 },
    { title: "Pending Reviews", value: 20 },
    { title: "Registered Authors", value: 32 }
  ];
  return (
  
    <section className="py-20 px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <SectionTitle
          title="Admin Dashboard"
          subtitle="Manage conference activities"
        />

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg"
            >
              <h3 className="text-gray-600">{stat.title}</h3>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <Link href="/dashboard/manage-submissions">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer">
              <h3 className="text-xl font-semibold">
                Manage Submissions
              </h3>
              <p className="text-gray-600 mt-2">
                Review and manage submitted papers
              </p>
            </div>
          </Link>

          <Link href="/dashboard/manage-registration">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer">
              <h3 className="text-xl font-semibold">
                Manage Registrations
              </h3>
              <p className="text-gray-600 mt-2">
                View and manage conference registrations
              </p>
            </div>
          </Link>

        </div>

      </div>

    </section>
  )
}

export default page
