'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import Image from 'next/image'

export default function EnrolmentPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  })

  const [uploadedFile, setUploadedFile] = useState(null)
  const [error, setError] = useState('')

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle drag & drop
  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) setUploadedFile(file)
  }

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError('Please fill in all required fields.')
      return
    }

    setError('')
    alert('Enrolment submitted successfully!')
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 md:ml-64 bg-gray-100 min-h-screen">
        <Navbar />

        <section className="p-6 md:p-10">
          <div className="bg-white rounded-xl p-6 md:p-10 max-w-5xl">

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <button className="px-4 py-2 bg-teal-700 text-white rounded-md text-sm">
                Individual
              </button>
              <button className="px-4 py-2 border rounded-md text-sm">
                Group
              </button>
            </div>

            <h2 className="font-semibold mb-6">Personal Details</h2>

            {/* Upload Area */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="border-2 border-dashed rounded-lg p-10 text-center text-sm text-gray-500 mb-8 flex flex-col items-center justify-center gap-2 cursor-pointer lg:w-[50%] w-full"
            >
              <Image
                src="/img_file.jpg"
                alt="Upload file"
                width={80}
                height={80}
              />
              {uploadedFile
                ? uploadedFile.name
                : 'Click to upload or Drag and drop'}
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
              >
                {/* First Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    placeholder="Enter first name"
                    className="input w-full"
                    onChange={handleChange}
                  />
                </div>

                {/* Middle Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Middle Name
                  </label>
                  <input
                    placeholder="Enter middle name"
                    className="input w-full"
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    placeholder="Enter last name"
                    className="input w-full"
                    onChange={handleChange}
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Phone Number
                  </label>
                  <input
                    placeholder="Enter phone number"
                    className="input w-full"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Email Address
                  </label>
                  <input
                    name="email"
                    placeholder="Enter email address"
                    className="input w-full"
                    onChange={handleChange}
                  />
                </div>

                {/* Date of Birth */}
                <div className="grid col-start-1">
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Date of Birth
                  </label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Enter date of birth"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Gender
                  </label>
                  <select className="input w-full">
                    <option>Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                {/* Plan */}
                <div className="grid col-start-1">
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Plan
                  </label>
                  <select className="input w-full">
                    <option>Family of 2</option>
                    <option>Family of 4</option>
                  </select>
                </div>

                {/* Address */}
                <div className="md:col-span-1">
                  <label className="block text-sm text-gray-600 mb-1 font-semibold">
                    Address
                  </label>
                  <input
                    placeholder="Enter address"
                    className="input w-full"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <p className="text-red-500 text-sm md:col-span-3">
                    {error}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="bg-teal-700 text-white px-6 py-2 rounded-md mt-4 md:col-span-3 w-fit hover:bg-teal-800 transition"
                >
                  Submit Details
                </button>
            </form>

          </div>
        </section>
      </main>
    </div>
  )
}
