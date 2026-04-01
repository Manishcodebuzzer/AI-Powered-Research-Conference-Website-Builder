"use client"
import React,{useEffect,useState} from 'react'
import SectionTitle from '@/components/SectionTitle'

const page = () => {
   const [submissions,setSubmissions]=useState([])

   useEffect(() => {
    const data = JSON.parse(localStorage.getItem("submissions")) || [];
    setSubmissions(data);
  }, []);

  const handleDelete = (index) => {
    const updated = submissions.filter((_, i) => i !== index);
  
    setSubmissions(updated); 
    localStorage.setItem("submissions", JSON.stringify(updated)); 
  };
 
  return (
    <section className="py-20 px-6 bg-gray-50 min-h-screen">

      <div className="max-w-6xl mx-auto">

        <SectionTitle 
          title="My Submissions"
          subtitle="Track the status of your submitted papers"
        />

        <div className="mt-10 overflow-x-auto">

          <table className="w-full border bg-white shadow rounded-lg overflow-hidden">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 border">Paper Title</th>
                <th className="p-4 border">Track</th>
                <th className="p-4 border">Submission Date</th>
                <th className="p-4 border">Status</th>
                <th className="p-4 border">Action</th>
               
              </tr>
            </thead>

            <tbody>
              {submissions.map((paper, index) => (
                <tr key={index} className="text-center">

                  <td className="p-4 border-2">{paper.title}</td>
                  <td className="p-4 border-2">{paper.track}</td>
                  <td className="p-4 border-2">{paper.date}</td>

                  <td className="p-4 border">
                    <span
                      className={`px-3 py-1 border-3 rounded-full text-white text-sm
                        ${
                          paper.status === "Accepted"
                            ? "bg-green-500"
                            : paper.status === "Rejected"
                            ? "bg-red-500"
                            : "bg-yellow-600"
                        }`}
                    >
                      {paper.status}
                    </span>

                  </td>
                  <td className="p-4 border">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-600 text-white px-3 py-1 rounded-xl hover:bg-red-600"
                  >
                    Delete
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
