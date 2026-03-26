import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      className="py-20 bg-green-50/50"
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-center text-3xl font-bold text-green-800">
          Contact <span className="text-yellow-900">Me</span>
        </h2>
        <p className="text-center text-black max-w-xl mx-auto mt-4 mb-16">
          Feel free to reach out for collaborations, job opportunities, or just a friendly hello 👋
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* LEFT: Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-md">
              <FaEnvelope className="text-green-800 text-xl" />
              <span className="text-black">sumaiyaamrin6@gmail.com</span>
            </div>

            <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-md">
              <FaPhoneAlt className="text-green-800 text-xl" />
              <span className="text-black">+880 1873 920873</span>
            </div>

            <div className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-md">
              <FaMapMarkerAlt className="text-green-800 text-xl" />
              <span className="text-black">Mirpur-Dhaka, Bangladesh</span>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://github.com/Amrin-Sumaiya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-black text-white hover:bg-gray-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sumaiya-amrin-3b2157283/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-blue-500 text-white hover:bg-green-900 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <form className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
            <div>
              <label className="block text-sm font-medium text-green-800 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-green-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-green-800 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-green-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-green-800 mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-green-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full font-semibold text-white bg-green-800 hover:bg-green-900 transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </motion.section>
  )
}

export default Contact
