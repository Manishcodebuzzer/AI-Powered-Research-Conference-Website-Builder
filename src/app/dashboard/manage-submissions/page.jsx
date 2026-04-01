"use client"
import React from 'react'
import SectionTitle from '@/components/SectionTitle'
const page = () => {
  const submissions = [
    {
      id: 1,
      title: "AI Based Smart Healthcare System",
      status: "Under Review",
      date: "12 Mar 2026"
    },
    {
      id: 2,
      title: "Machine Learning in Cyber Security",
      status: "Accepted",
      date: "10 Mar 2026"
    }
  ];
  return (
    <section className="py-20 px-6">

    <div className="max-w-6xl mx-auto">

      <SectionTitle
        title="My Submissions"
        subtitle="View your submitted research papers"
      />

      <div className="mt-10 overflow-x-auto">

        <table className="w-full border rounded-lg">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Paper Title</th>
              <th className="p-3 text-left">Submission Date</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>

            {submissions.map((paper) => (
              <tr key={paper.id} className="border-t">

                <td className="p-3">{paper.title}</td>
                <td className="p-3">{paper.date}</td>
                <td className="p-3">{paper.status}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>

  </section>
  )
}

export default page
