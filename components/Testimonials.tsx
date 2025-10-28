
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="bg-slate-100 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Trusted by Leading Healthcare Providers
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            See what our partners are saying about our impact on their operations.
          </p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <div className="p-6 flex-grow">
                <blockquote className="text-slate-700 italic">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
              </div>
              <div className="p-6 bg-slate-50 mt-auto">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={testimonial.name} />
                  </div>
                  <div className="ml-4">
                    <div className="text-base font-medium text-slate-900">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
