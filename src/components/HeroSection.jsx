import React from 'react';

const HeroSection = () => (
  <section className="flex flex-col items-center justify-center py-24 px-4 bg-gradient-to-br from-blue-600 via-blue-400 to-blue-200 shadow-xl h-full rounded-b-3xl">
    <img src="https://www.integrityaction.org/assets/img/shared/integrity-action.svg" alt="Integrity Action Logo" className="h-24 mb-8 drop-shadow-lg" />
    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 text-center drop-shadow">Integrity Action</h1>
    <p className="text-xl md:text-2xl text-blue-900 bg-white bg-opacity-70 rounded-lg px-6 py-4 mb-8 text-center max-w-2xl shadow">
      Building trust in finance through transparency, accountability, and ethical action. Empowering organizations to manage their finances with integrity.
    </p>
    <div className="flex gap-4">
      <a href="#services" className="bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-blue-800 transition">Our Services</a>
      <a href="#contact" className="bg-white text-blue-700 px-6 py-3 rounded-xl font-bold shadow hover:bg-blue-100 transition">Contact Us</a>
    </div>
  </section>
);

export default HeroSection;
