import React from 'react'
import { motion } from 'framer-motion'
import { skills as skillsData } from '../assets/assets'

const SkillsSection = () => {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      className="py-16 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-green-800 mb-4">
          My <span className="text-yellow-900">Skills</span>
        </h2>

        <p className="text-center text-black max-w-2xl mx-auto mb-12 text-sm sm:text-base">
          My core technologies for full-stack and frontend-focused web development
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-green-800/20 rounded-2xl p-6 cursor-pointer
              hover:shadow-lg transition-all"
            >
              {/* Icon */}
              <div className="text-yellow-900 text-4xl mb-4">
                <skill.icon />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                {skill.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-black mb-4 leading-relaxed">
                {skill.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-green-800 text-white px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  )
}

export default SkillsSection
