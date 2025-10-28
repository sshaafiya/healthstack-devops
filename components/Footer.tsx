
import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-300">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <a href="#" className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-2xl font-bold text-white">HealthStack</span>
            </a>
            <p className="text-slate-400 text-base">
              Modern DevOps for mission-critical healthcare systems.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Solutions</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">Automation</a></li>
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">Containerization</a></li>
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">CI/CD</a></li>
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">Compliance</a></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  {NAV_LINKS.map(link => (
                     <li key={link.name}><a href={link.href} className="text-base text-slate-300 hover:text-white">{link.name}</a></li>
                  ))}
                   <li><a href="#" className="text-base text-slate-300 hover:text-white">About</a></li>
                   <li><a href="#" className="text-base text-slate-300 hover:text-white">Careers</a></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="text-base text-slate-300 hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8">
          <p className="text-base text-slate-400 text-center">&copy; {new Date().getFullYear()} HealthStack Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
