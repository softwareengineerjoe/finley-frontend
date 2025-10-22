import React from 'react';

const AboutSection = () => (
  <section className="flex flex-col items-center justify-center py-12 px-6 bg-white rounded-2xl shadow-lg border border-blue-100">
    <div className="flex items-center mb-4">
      <span className="inline-block bg-blue-100 text-blue-700 rounded-full p-3 mr-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z" /></svg>
      </span>
      <h2 className="text-3xl font-bold text-blue-700">About Us</h2>
    </div>
    <p className="text-lg text-gray-700 text-center max-w-xl">
      Integrity Action is dedicated to promoting transparency and accountability in financial management.<br />
      Our mission is to empower organizations to operate ethically and build trust with their stakeholders.
    </p>
  </section>
);

export default AboutSection;
