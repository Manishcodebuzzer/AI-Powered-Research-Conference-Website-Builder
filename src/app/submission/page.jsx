"use client"
import React,{useState} from 'react'
import SectionTitle from '@/components/SectionTitle'
import { useRouter } from "next/navigation";
const page = () => {
  const router=useRouter()
  const [formData, setFormData] = useState({
    title: "",
    abstract: "",
    track: "",
    author: "",
    file: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSubmission = {
      title: formData.title,
      abstract: formData.abstract,
      track: formData.track,
      author: formData.author,
      fileName: formData.file ? formData.file.name : "",
      date: new Date().toLocaleDateString(),
      status: "Under Review"
    };
  
    const existing = JSON.parse(localStorage.getItem("submissions")) || [];
  
    existing.push(newSubmission);
  
    localStorage.setItem("submissions", JSON.stringify(existing));
  
    alert("Paper Submitted Successfully!");

    setFormData({
      title: "",
      abstract: "",
      track: "",
      author: "",
      file: null,
    });
  
    router.push("/my-submissions");
  };
  

  return (
    <section className="py-20 px-6 bg-gray-50">

    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">

      <SectionTitle
        title="Submit Your Paper"
        subtitle="Upload your research paper for review"
      />

      <form onSubmit={handleSubmit} className="space-y-6 mt-8">

        <input
          type="text"
          name="title"
          placeholder="Paper Title"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <textarea
          name="abstract"
          placeholder="Paper Abstract"
          rows="5"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        ></textarea>

        <select
          name="track"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        >
          <option value="">Select Track</option>
          <option>Artificial Intelligence</option>
          <option>Machine Learning</option>
          <option>Internet of Things</option>
          <option>Robotics</option>
        </select>

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="file"
          accept=".pdf"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Submit Paper
        </button>

      </form>

    </div>

  </section>
  )
}
export default page;
    