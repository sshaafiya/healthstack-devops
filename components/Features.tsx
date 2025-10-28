
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-blue-600 tracking-wider uppercase">Our Technology Stack</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Tools for Modern Healthcare Infrastructure
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500">
            We use a curated set of industry-leading tools to build and manage robust, automated, and secure systems.
          </p>
        </div>
        <div className="mt-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div key={feature.name} className="bg-white p-6 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-white">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-medium text-slate-900 tracking-tight">{feature.title}</h3>
                <p className="mt-2 text-base text-slate-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
