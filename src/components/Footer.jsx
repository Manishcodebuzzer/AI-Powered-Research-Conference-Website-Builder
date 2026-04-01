import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-xl font-bold mb-3">
            ICAI 2026
          </h2>

          <p className="text-gray-400">
            International Conference on Artificial Intelligence
            bringing researchers, academicians, and industry
            experts together to discuss emerging technologies.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>About</li>
            <li>Call For Papers</li>
            <li>Speakers</li>
            <li>Registration</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Contact
          </h3>

          <p className="text-gray-400">
            Department of Computer Science
          </p>

          <p className="text-gray-400">
            JV University, India
          </p>

          <p className="text-gray-400">
            conference@xyz.edu
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
        © 2026 ICAI Conference. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
