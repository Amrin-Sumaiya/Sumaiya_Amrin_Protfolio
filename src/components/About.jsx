import React from 'react'
import { aboutInfo, assets } from '../assets/assets'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      className="py-16 md:py-20 bg-green-50/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="text-3xl sm:text-3xl font-bold text-center mb-4 text-green-800">
          About <span className="text-yellow-900">Me</span>
        </h2>

        <p className="text-center text-gray-900 max-w-2xl mx-auto mb-12 md:mb-16 text-sm sm:text-base">
          Let's introduce about me and my passion
        </p>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Image */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="w-full lg:w-1/2 rounded-2xl overflow-hidden"
          >
            <img
              src={assets.profileImg}
              alt="Profile"
              className="w-full h-full sm:h-96 lg:h-full object-cover"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="rounded-2xl p-4 sm:p-6 md:p-8">

              <h3 className="text-xl sm:text-2xl text-green-800 font-semibold mb-4">
                My Journey in Web Development
              </h3>

              <p className="text-black mb-6 text-sm sm:text-base leading-relaxed">
                Hello! I’m Sumaiya Amrin, a Computer Science and Engineering graduate from
                Daffodil International University with a GPA of 3.02. During my academic
                journey, I developed a strong foundation in software development and
                successfully completed my thesis on a MERN Stack-based School Management System.
              </p>

              <p className="text-black mb-10 text-sm sm:text-base leading-relaxed">
                I am deeply passionate about web development, especially designing creative,
                user-friendly frontend interfaces that deliver meaningful user experiences.
                I enjoy transforming ideas into visually appealing and responsive websites.
              </p>

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-green-800/20 rounded-2xl p-5 sm:p-6
                    transition-transform duration-300 hover:-translate-y-2"
                  >
                    <div className="text-yellow-900 text-3xl sm:text-4xl mb-3">
                      <data.icon />
                    </div>

                    <h4 className="text-base sm:text-lg font-semibold text-green-900 mb-2">
                      {data.title}
                    </h4>

                    <p className="text-black text-xs sm:text-sm leading-relaxed">
                      {data.description}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}

export default About
