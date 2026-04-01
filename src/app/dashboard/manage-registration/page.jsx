import React from 'react'
import SectionTitle from '@/components/SectionTitle';

const page = () => {
  const registrations = [
    {
      id: 1,
      type: "Author",
      amount: "$150",
      status: "Paid",
      date: "15 Mar 2026"
    }
  ];
  return (
    <section className="py-20 px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <SectionTitle
          title="Manage Registration"
          subtitle="View your conference registration details"
        />

        <div className="mt-10 overflow-x-auto">

          <table className="w-full border rounded-lg bg-white">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Registration Type</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Payment Status</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Receipt</th>
              </tr>
            </thead>

            <tbody>

              {registrations.map((reg) => (
                <tr key={reg.id} className="border-t">

                  <td className="p-3">{reg.type}</td>
                  <td className="p-3">{reg.amount}</td>

                  <td className="p-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded">
                      {reg.status}
                    </span>
                  </td>

                  <td className="p-3">{reg.date}</td>

                  <td className="p-3">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                      Download
                    </button>
                  </td>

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
