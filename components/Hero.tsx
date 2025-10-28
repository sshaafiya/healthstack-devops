
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="absolute inset-0">
        <div className="h-1/3 bg-white sm:h-2/3"></div>
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
            <span className="block">Revolutionizing Healthcare IT</span>
            <span className="block text-blue-600">with Modern DevOps</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-slate-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Secure, scalable, and compliant infrastructure powered by Ansible, Kubernetes, GitHub, and Jenkins to accelerate innovation and improve patient outcomes.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <a
                href="#features"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-transform hover:scale-105"
              >
                Learn More
              </a>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <a
                href="#contact"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
       <div className="mt-12 lg:mt-20 relative sm:max-w-xl sm:mx-auto lg:max-w-4xl">
            <div className="aspect-w-16 aspect-h-9">
              <img
                className="rounded-lg shadow-2xl object-cover"
                src="https://picsum.photos/1200/600?grayscale&blur=2"
                alt="Healthcare technology infrastructure"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent"></div>
        </div>
    </section>
  );
};

export default Hero;
