'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    step: '01',
    title: 'Create your account',
    description: 'Quickly set up your secure Sapphire workspace with end-to-end encryption.',
  },
  {
    step: '02',
    title: 'Customize your AI',
    description: 'Tailor Sapphire to your specific needs, industry, and workflow preferences.',
  },
  {
    step: '03',
    title: 'Build projects',
    description: 'Import your documentation, goals, and roadmaps to give your AI context.',
  },
  {
    step: '04',
    title: 'Automate & Assist',
    description: 'Let Sapphire handle the repetitive work while you focus on high-level strategy.',
  },
  {
    step: '05',
    title: 'Scale Productivity',
    description: 'Watch your output double as Sapphire grows smarter with every interaction.',
  },
];

const modules = [
  'Memory',
  'Projects',
  'Research',
  'Assistant',
  'Voice',
  'Automation',
  'Knowledge Base',
  'Workspace',
];

export default function HowItWorksAndEcosystem() {
  return (
    <>
      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-black/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-bold text-white mb-6">Seamless Integration</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Getting started with Sapphire is simple. We've designed the onboarding experience to
                be as intuitive as the OS itself.
              </p>
              <div className="p-1 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10">
                <div className="p-6 rounded-[14px] bg-black/40 backdrop-blur-xl">
                  <div className="text-blue-400 font-bold mb-2">Did you know?</div>
                  <div className="text-sm text-gray-400">
                    94% of early beta users reported a 2x increase in project organization speed
                    within the first 48 hours.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3 space-y-8">
              {steps.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <div className="text-2xl font-bold text-blue-500/50 group-hover:text-blue-500 transition-colors">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Sapphire Ecosystem</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-20">
            A growing suite of interconnected modules designed to handle every aspect of your
            professional life.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={module}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative group p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors" />
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white mb-3">Sapphire {module}</h3>
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                    Coming Soon
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
