
import React from 'react';

export const NAV_LINKS = [
  { name: 'Features', href: '#features' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Testimonials', href: '#testimonials' },
];

const AnsibleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const KubernetesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
);

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.82c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.942.359.308.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
    </svg>
);

const JenkinsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
        <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path d="M12 14a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
);


export const FEATURES = [
  {
    icon: <AnsibleIcon />,
    name: 'Ansible',
    title: 'Automated Configuration',
    description: 'Streamline application deployment and configuration management, ensuring consistency and compliance across all environments.',
  },
  {
    icon: <KubernetesIcon />,
    name: 'Kubernetes',
    title: 'Scalable Container Orchestration',
    description: 'Build resilient, scalable, and self-healing infrastructure for your critical healthcare applications with industry-leading container orchestration.',
  },
  {
    icon: <GithubIcon />,
    name: 'GitHub',
    title: 'Collaborative & Secure Code',
    description: 'Leverage secure version control and collaborative workflows to manage infrastructure as code, enhancing transparency and auditability.',
  },
  {
    icon: <JenkinsIcon />,
    name: 'Jenkins',
    title: 'Continuous Integration & Delivery',
    description: 'Automate your build, test, and deployment pipelines to deliver updates faster and more reliably, reducing manual errors.',
  },
];

export const BENEFITS = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Enhanced Security & Compliance',
    description: 'Automate security controls and maintain a compliant environment for sensitive patient data, adhering to HIPAA and other regulations.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Increased Agility',
    description: 'Respond faster to changing healthcare needs with rapid, reliable, and repeatable deployment pipelines.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Improved Reliability & Uptime',
    description: 'Leverage self-healing and automated recovery features to ensure your critical systems are always available for patient care.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
      </svg>
    ),
    title: 'Reduced Operational Costs',
    description: 'Automate manual tasks and optimize resource utilization to lower infrastructure and operational expenses.',
  },
];

export const TESTIMONIALS = [
  {
    quote: 'HealthStack transformed our deployment process. We went from monthly releases to multiple deployments a day, all while improving our security posture. It’s been a game-changer for our patient portal.',
    name: 'Dr. Evelyn Reed',
    title: 'CIO, North Valley Health System',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
  {
    quote: 'The reliability we’ve gained with their Kubernetes-managed infrastructure is incredible. Our EMR system has never been more stable, which is critical for our clinicians and patients.',
    name: 'Mark Chen',
    title: 'Head of IT, Lakeside General Hospital',
    avatar: 'https://picsum.photos/id/1005/100/100',
  },
  {
    quote: 'As a fast-growing telehealth provider, we needed to scale quickly and securely. HealthStack’s DevOps expertise allowed us to meet demand without compromising on HIPAA compliance. Highly recommended.',
    name: 'Samantha Jones',
    title: 'CTO, ConnectCare Telehealth',
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
];
