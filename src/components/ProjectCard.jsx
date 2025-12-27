import React from 'react'

const ProjectCard = ({ title, description, image, tech, demo, code }) => {
  return (
    <div className="flex flex-col h-full bg-green-800/20 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 shadow-md">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 sm:h-52 object-cover"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-lg font-semibold text-green-800 mb-2">
          {title}
        </h3>

        <p className="text-sm text-gray-700 mb-4 whitespace-pre-line">
          {description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item, index) => (
            <span
              key={index}
              className="text-xs bg-green-800 text-white px-3 py-1 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-auto flex flex-col sm:flex-row gap-3">
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center inline-flex items-center justify-center h-11 px-6 rounded-full font-semibold text-green-900 border border-green-800 hover:bg-green-900 hover:text-green-100 transition duration-300"
          >
            View Project
          </a>

          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center inline-flex items-center justify-center h-11 px-6 rounded-full font-semibold text-green-900 border border-green-800 hover:bg-green-900 hover:text-green-100 transition duration-300"
          >
            Code
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
