import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { workData } from '../assets/assets';

const Work = () => {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: false, amount: 0.2 }}
      className="py-16 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-green-800">
          Work <span className="text-yellow-900">Experience</span>
        </h2>

        <p className="text-center text-black max-w-2xl mx-auto mb-16 mt-4">
          My professional experience includes working with various technologies and frameworks to build scalable web applications.
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {workData?.map((work, index) => (
              <div
                key={index}
                className="relative pl-10 border-l-2 border-green-800/30 hover:-translate-y-1 transition duration-300"
              >
                {/* Dot */}
                <span className="absolute left-9px top-1 w-4 h-4 rounded-full bg-green-800"></span>
                {/* Content */}
                <div className="bg-green-800/20 rounded-xl p-6 shadow-md">
                  <h3 className="text-lg font-semibold text-green-800">{work.role}</h3>

                  <p className="text-sm font-bold text-yellow-900">
                    {work.company} <span className="font-medium">({work.duration})</span>
                  </p>

                  <p className="text-sm text-gray-700 mt-2">{work.description}</p>
                </div>
              </div>
            )) || (
              <p className="text-center text-gray-500">No work experience available.</p>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
