import React from 'react';
import { Calculator, BookOpen, Lightbulb } from 'lucide-react'; // Using lucide-react for icons

function Apk() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 to-green-900 text-white font-inter">
      {/* Header */}
      <header className="py-4 px-8 flex justify-between items-center bg-transparent">
        <div className="flex items-center">
          {/* Placeholder for logo */}
          <div className="h-8 w-8 bg-green-400 rounded-full mr-2"></div>
          <span className="text-lg font-bold">ECOFOOTPRINT</span>
        </div>
        <nav className="hidden md:flex space-x-6 items-center">
          <a href="/" className="hover:text-green-300 transition-colors">home</a>
          <a href="/mission" className="hover:text-green-300 transition-colors">our mission</a>
          <a href="/tools" className="hover:text-green-300 transition-colors">explore our tools</a>
          <a href="/education" className="hover:text-green-300 transition-colors">eco education</a>
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-105">
            Calculate Now
          </button>
        </nav>
        {/* Mobile menu button - not implemented for simplicity but would go here */}
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 px-4 md:py-24">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
          Discover How You Can Reduce Your Carbon Footprint
        </h1>
        <p className="text-base md:text-lg max-w-3xl mx-auto mb-12 opacity-90">
          At ourcarbonfootprint.co, we provide personalized carbon footprint calculators, educational guides on sustainability, and carbon offsetting projects. Our goal is to empower individuals and businesses to understand and reduce their environmental impact.
        </p>
      </section>

      {/* Feature Cards Section */}
      <section className="bg-gradient-to-br from-green-800 to-green-950 py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Carbon Calculator Card */}
          <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl p-6 text-center shadow-xl border border-green-600 flex flex-col items-center transform transition-transform duration-300 hover:scale-105">
            <div className="bg-green-500 p-4 rounded-full mb-4">
              <Calculator size={48} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Carbon Calculator</h2>
            <p className="text-sm opacity-80 mb-6 flex-grow">
              Use our calculator to understand your impact on the environment through energy usage, transportation choices, and waste production.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-105">
              CALCULATE NOW
            </button>
          </div>

          {/* Educational Resources Card */}
          <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl p-6 text-center shadow-xl border border-green-600 flex flex-col items-center transform transition-transform duration-300 hover:scale-105">
            <div className="bg-green-500 p-4 rounded-full mb-4">
              <BookOpen size={48} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Educational Resources</h2>
            <p className="text-sm opacity-80 mb-6 flex-grow">
              Access a wealth of sustainability articles, guides, and tips to expand your knowledge and make informed decisions about reducing your carbon footprint.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-105">
              LEARN NOW
            </button>
          </div>

          {/* Reduction Plans Card */}
          <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl p-6 text-center shadow-xl border border-green-600 flex flex-col items-center transform transition-transform duration-300 hover:scale-105">
            <div className="bg-green-500 p-4 rounded-full mb-4">
              <Lightbulb size={48} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Reduction Plans</h2>
            <p className="text-sm opacity-80 mb-6 flex-grow">
              Receive tailored reduction plans offering actionable steps and strategies based on your specific carbon footprint data to help you lower your emissions effectively.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full shadow-lg transform transition-transform duration-200 hover:scale-105">
              COMING SOON
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Bar/Footer */}
      <footer className="bg-gray-100 py-4 px-8 text-center">
        <div className="bg-gray-700 w-24 h-2 mx-auto rounded-full"></div>
      </footer>
    </div>
  );
}

export default Apk;
