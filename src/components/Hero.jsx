import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <motion.div
      id="home"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: true }}
      className="min-h-screen flex items-center pt-24 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-12">

        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-green-900 mb-4 leading-tight">
            Hi, I'm <span className="text-green-800">Sumaiya Amrin</span>
          </h1>

<TypeAnimation
  sequence={[
    "Full-Stack Web Developer | MERN | WordPress | Elementor",
    2000,
  ]}
  wrapper="h2"
  speed={50}
  repeat={Infinity}
  className="text-sm sm:text-xl lg:text-2xl text-yellow-900 font-bold mb-4"
/>

          <p className="text-black text-base sm:text-lg lg:text-xl font-sans leading-relaxed">
            I am a passionate frontend-focused developer with experience in the
            MERN stack, including Node.js, Express.js, and MongoDB. I enjoy
            learning new coding skills and creating clean, creative, and
            visually appealing designs.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            {/* Download CV */}
            <a
              href="/Sumaiya_Amrin(CV).pdf"
              download
              className="inline-flex items-center justify-center h-11 sm:h-12 px-6 sm:px-8 rounded-full font-semibold text-green-900
              bg-green-300/20 backdrop-blur-md shadow-inner hover:bg-green-900 hover:text-green-100
              transition-all duration-300 border border-green-800"
            >
              Download CV / Resume
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center h-11 sm:h-12 px-6 sm:px-8 rounded-full font-semibold text-green-900
              bg-green-300/20 backdrop-blur-md shadow-inner hover:bg-green-900 hover:text-green-100
              transition-all duration-300 border border-green-800"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80">
            
            {/* Gradient Background */}
            <div className="absolute inset-0 rounded-full bg-green-800 opacity-70 blur-lg" />

            {/* Profile Image */}
            <motion.img
              src={assets.firstProfileImg}
              alt="Sumaiya Amrin"
              className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default Hero
