import React from 'react'
import { FaBullseye, FaLightbulb } from "react-icons/fa";

function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-24">
      
      {/*  PAGE HEADER  */}
      <section className="max-w-5xl mx-auto text-center mb-20 animate-fadeInUp">
        <h1 className="text-5xl md:text-6xl font-bold">
          About <span className="text-red-600">Us</span>
        </h1>
        <p className="mt-6 text-gray-300 text-lg">
          Welcome to the GPIT Web Application. We build modern software solutions 
          that help businesses grow faster, smarter, and safer.
        </p>
      </section>

      {/*  OUR MISSION & VISION */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* MISSION */}
        <div className="mission-card bg-neutral-900 border border-neutral-800 p-8 rounded-xl animate-fadeInLeft hover:-translate-y-2 transition-all duration-300">
          <div className="text-red-600 text-5xl mb-4">
            <FaBullseye />
          </div>
          <h2 className="text-2xl font-bold mb-2">Our Mission</h2>
          <p className="text-gray-400">
            To deliver innovative, reliable, and scalable software solutions 
            that empower businesses to reach their full potential.
          </p>
        </div>

        {/* VISION */}
        <div className="vision-card bg-neutral-900 border border-neutral-800 p-8 rounded-xl animate-fadeInRight hover:-translate-y-2 transition-all duration-300">
          <div className="text-red-600 text-5xl mb-4">
            <FaLightbulb />
          </div>
          <h2 className="text-2xl font-bold mb-2">Our Vision</h2>
          <p className="text-gray-400">
            To be a leading software solutions provider recognized for innovation, 
            excellence, and impact in the digital world.
          </p>
        </div>

      </section>
    </main>
  )
}

export default AboutPage
