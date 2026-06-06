'use client';

import { motion } from 'framer-motion';
import { Monitor, Database, Briefcase, Search, BarChart, MessageSquare } from 'lucide-react';

const showcases = [
  {
    title: 'Unified Dashboard',
    description: 'Your entire digital life in a single, high-performance view.',
    icon: Monitor,
    image: 'bg-gradient-to-br from-blue-900/40 to-black',
  },
  {
    title: 'Memory System',
    description: 'A persistent knowledge graph of every interaction and project.',
    icon: Database,
    image: 'bg-gradient-to-br from-cyan-900/40 to-black',
  },
  {
    title: 'Project Boards',
    description: 'Next-gen tracking with AI-assisted roadmap generation.',
    icon: Briefcase,
    image: 'bg-gradient-to-br from-blue-800/40 to-black',
  },
];

export default function Showcase() {
  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience Sapphire</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Visualizing the future of human-AI collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {showcases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group"
            >
              <div
                className={`aspect-[4/3] rounded-3xl ${item.image} border border-white/10 p-1 mb-6 relative overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                  <item.icon className="w-32 h-32 text-blue-500" />
                </div>
                {/* Mock UI elements */}
                <div className="absolute top-6 left-6 right-6 flex justify-between">
                  <div className="h-2 w-12 bg-white/20 rounded" />
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500/50" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                    <div className="h-2 w-2 rounded-full bg-green-500/50" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6 space-y-3">
                  <div className="h-2 w-full bg-white/10 rounded" />
                  <div className="h-2 w-3/4 bg-white/10 rounded" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Large Central Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-1 rounded-[40px] bg-gradient-to-b from-blue-500/30 to-transparent border border-white/20"
        >
          <div className="bg-black rounded-[38px] overflow-hidden relative aspect-video flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 blur-2xl scale-110" />
            <div className="relative z-10 text-center px-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 text-sm font-bold mb-8">
                <BarChart className="w-4 h-4" /> Real-time Intelligence
              </div>
              <h3 className="text-3xl md:text-6xl font-bold text-white mb-8 tracking-tighter">
                The Interface of Infinite Potential
              </h3>
              <div className="flex flex-wrap justify-center gap-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Uptime
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">50ms</div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Latency
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">E2E</div>
                  <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Encrypted
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
