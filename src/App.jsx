import './index.css';
import Chatbot from './Chatbot';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import { useState } from 'react';

function App() {
  const [showChatbot, setShowChatbot] = useState(false);
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col font-sans relative">
      <div className="w-full mx-auto">
        <HeroSection />
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-0 py-12">
          <AboutSection />
          <ServicesSection />
        </div>
        <ContactSection />
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
          <button
            onClick={() => setShowChatbot(v => !v)}
            className={`w-16 h-16 flex items-center justify-center rounded-full shadow-2xl bg-gradient-to-br from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 transition-transform duration-200 border-4 border-white cursor-pointer ${showChatbot ? 'scale-110' : 'scale-100'}`}
            aria-label={showChatbot ? 'Hide Financial AI Chatbot' : 'Show Financial AI Chatbot'}
          >
            {showChatbot ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20h9M12 4h9M4 4h.01M4 20h.01M8 8h8v8H8V8z" /></svg>
            )}
          </button>
        </div>
        {showChatbot && (
          <section id="chatbot" className="fixed bottom-24 right-6 z-40 w-80 h-108 md:w-96 shadow-2xl rounded-xl overflow-hidden">
            <Chatbot />
          </section>
        )}
      </div>
      <footer className="w-full py-6 bg-gray-900 text-gray-300 text-center text-sm mt-auto shadow-inner">
        &copy; {new Date().getFullYear()} Integrity Action. All rights reserved.
      </footer>
    </main>
  );
}

export default App
