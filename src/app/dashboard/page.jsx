import React from 'react'
import Link from 'next/link'
import SectionTitle from '@/components/SectionTitle'

const page = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <SectionTitle
          title="User Dashboard"
          subtitle="Manage your conference activities"
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          <Link href="/submission">
            <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg cursor-pointer">
              <h3 className="text-xl font-semibold">Submit Paper</h3>
              <p className="text-gray-600 mt-2">
                Upload a new research paper.
              </p>
            </div>
          </Link>

          <Link href="/my-submissions">
            <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg cursor-pointer">
              <h3 className="text-xl font-semibold">My Submissions</h3>
              <p className="text-gray-600 mt-2">
                View and manage submitted papers.
              </p>
            </div>
          </Link>

          <Link href="/dashboard/manage-registration">
            <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg cursor-pointer">
              <h3 className="text-xl font-semibold">Registration Status</h3>
              <p className="text-gray-600 mt-2">
                Check conference registration details.
              </p>
            </div>
          </Link>

        </div>

      </div>

    </section>
  )
}

export default page
