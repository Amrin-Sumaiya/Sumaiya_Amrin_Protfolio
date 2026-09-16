import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
import ProjectCard from './ProjectCard'

const Projects = () => {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      className="py-16 md:py-20 bg-green-50/50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-bold text-green-800">
          My <span className="text-yellow-900">Projects</span>
        </h2>

        <p className="text-center text-black max-w-2xl mx-auto mb-16 mt-4">
          A selection of projects that showcase my skills and experience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
              tech={project.tech}
              demo={project.demo}
              code={project.code}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Projects
