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
        <div className="text-center mb-12 md:mb-16">
          <span className="text-yellow-900 text-xs sm:text-sm font-semibold tracking-widest uppercase">
            Get To Know
          </span>
          <h2 className="text-3xl sm:text-3xl font-bold mt-2 text-green-800">
            About <span className="text-yellow-900">Me</span>
          </h2>
          <p className="text-center text-gray-900 max-w-2xl mx-auto mt-3 text-sm sm:text-base">
            Let's introduce about me and my passion
          </p>
        </div>

        {/* Content — equal-height grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">

          {/* Image */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="relative h-full"
          >
            <div className="relative h-80 sm:h-[28rem] lg:h-full rounded-2xl overflow-hidden shadow-xl">
              <img
                src={assets.profileImg}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white rounded-2xl shadow-lg px-5 py-4 flex flex-col items-center border border-green-800/10">
              <span className="text-2xl font-bold text-green-800">3.02</span>
              <span className="text-[11px] sm:text-xs text-black tracking-wide">CGPA</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="h-full flex flex-col justify-center"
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

              {/* Cards — original style preserved */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-green-800/20 rounded-2xl p-3 sm:p-4 md:p-6 flex flex-col items-center text-center
                    transition-transform duration-300 hover:-translate-y-2"
                  >
                    <div className="text-yellow-900 text-3xl sm:text-xl mb-2">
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