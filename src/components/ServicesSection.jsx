import React from 'react';

const services = [
  {
    name: 'Financial Policy Consulting',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 118 0v2m-4 4v-4m0 0V5a2 2 0 10-4 0v8" /></svg>
    ),
  },
  {
    name: 'AI-powered Financial Chatbot',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8a9 9 0 100-18 9 9 0 000 18z" /></svg>
    ),
  },
  {
    name: 'Compliance & Risk Management',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    ),
  },
  {
    name: 'Training & Workshops',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 17l4 4 4-4m0-5V3a1 1 0 00-1-1H7a1 1 0 00-1 1v9m0 0v5a1 1 0 001 1h10a1 1 0 001-1v-5" /></svg>
    ),
  },
];

const ServicesSection = () => (
  <section id='services' className="flex flex-col items-center justify-center py-12 px-6 bg-white rounded-2xl shadow-lg border border-blue-100">
    <div className="flex items-center mb-4">
      <span className="inline-block bg-blue-100 text-blue-700 rounded-full p-3 mr-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6" /></svg>
      </span>
      <h2 className="text-3xl font-bold text-blue-700">Our Services</h2>
    </div>
    <ul className="grid gap-6 mt-4 w-full max-w-md">
      {services.map((service, idx) => (
        <li key={idx} className="flex items-center bg-blue-50 rounded-xl p-4 shadow">
          <span className="mr-4">{service.icon}</span>
          <span className="text-lg text-blue-900 font-medium">{service.name}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default ServicesSection;
