import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <motion.div
      id="home"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: true }}
      className="min-h-screen flex items-center pt-20 bg-white"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Left Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="font-bold text-6xl text-green-900 mb-4">
            Hi, I'm <span className="text-green-800">Sumaiya Amrin</span>
          </h1>

          <h2 className="text-3xl text-yellow-900 font-bold mb-4 typewriter">
            MERN Stack Developer
          </h2>

          <p className="text-black text-xl font-sans leading-relaxed">
            I am a passionate frontend-focused developer with experience in the
            MERN stack, including Node.js, Express.js, and MongoDB. I enjoy
            learning new coding skills and creating clean, creative, and
            visually appealing designs.
          </p>

          {/* Buttons */}
<div className="flex gap-4 mt-6">
  {/* Primary Button */}
<a
  href="/AMRIN_CV(Resume).pdf"
  download
  className="inline-flex items-center justify-center h-12 px-8 rounded-full font-semibold text-green-900 bg-green-300/20 backdrop-blur-md
  shadow-inner hover:bg-green-900 hover:text-green-100 transition-all duration-300 whitespace-nowrap border border-green-800"
>
  Download CV / Resume
</a>


  {/* Secondary Button */}
  <a
    href="#contact"
    className="inline-flex items-center justify-center h-12 px-8  rounded-full font-semibold text-green-900 bg-green-300/20 backdrop-blur-md
 shadow-inner  hover:bg-green-900 hover:text-green-100 transition-all duration-300 whitespace-nowrap border border-green-800"
  >  Contact Me
  </a>
</div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            
            {/* Gradient Background */}
            <div className="absolute inset-0 rounded-full bg-green-800 opacity-70 blur-lg" />

            {/* Profile Image */}
            <motion.img
              src={assets.profileImg}
              alt="Sumaiya Amrin"
              className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                repeatType: 'loop',
              }}

            />
          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default Hero
