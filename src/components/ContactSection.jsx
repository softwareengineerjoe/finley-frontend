import React from 'react';

const ContactSection = () => (
  <section id="contact" className="flex flex-col items-center justify-center py-12 px-6 bg-white rounded-2xl shadow-lg border border-blue-100">
    <div className="flex items-center mb-4">
      <span className="inline-block bg-blue-100 text-blue-700 rounded-full p-3 mr-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12v1m0 4v1m-8-5v1m0 4v1m8-9V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6" /></svg>
      </span>
      <h2 className="text-3xl font-bold text-blue-700">Contact Us</h2>
    </div>
    <p className="text-lg text-gray-700 text-center max-w-xl mb-4">
      Have questions or want to learn more? Reach out to our team!
    </p>
    <a
      href="mailto:info@integrityaction.org"
      className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-3 rounded-xl font-bold shadow hover:scale-105 transition-transform duration-200"
    >
      info@integrityaction.org
    </a>
  </section>
);

export default ContactSection;
