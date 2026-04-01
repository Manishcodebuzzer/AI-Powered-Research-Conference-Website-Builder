"use client"
import React,{useState} from "react"
import SectionTitle from "@/components/SectionTitle"
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"

const page = () => {
  const searchParams = useSearchParams();
  const categoryFromURL = searchParams.get("type") || "";
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        affiliation: "",
        password: "",
        category: categoryFromURL
      });
    
      const handleChange = (e) => {
        setFormData({
          ...formData,
          [e.target.name]: e.target.value
        });
      };
    
      const router = useRouter()

      const handleSubmit = (e) => {
        e.preventDefault()
      
        router.push(`/payment?type=${formData.category}`)
      }

  return (
    <section className="py-20 px-6 bg-gray-50 min-h-screen flex items-center">

    <div className="max-w-md mx-auto w-full bg-white p-8 rounded-lg shadow">

      <SectionTitle
        title="Author Registration"
        subtitle="Create an account to submit your research paper"
      />

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

       <select
         name="category"
         value={formData.category}
         onChange={handleChange}
         className="w-full border p-3 rounded-lg"
       >
         <option value="">Select Category</option>
         <option value="Students">Students</option>
         <option value="Research Scholars">Research Scholars</option>
         <option value="Faculty">Faculty</option>
         <option value="Industry Professionals">Industry Professionals</option>
       </select>
       
        <input
          type="text"
          name="affiliation"
          placeholder="University / Organization"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Create Password"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Register
        </button>

      </form>

    </div>

  </section>
  )
}

export default page
