'use client';

import { motion } from 'framer-motion';
import { Brain, Layers, Layout, Search, Zap, FolderTree, Eye, TrendingUp } from 'lucide-react';

const features = [
  {
    title: 'Long-Term Memory',
    description:
      'Remember conversations, preferences, projects, and important information forever.',
    icon: Brain,
    color: 'blue',
  },
  {
    title: 'Project Management',
    description: 'Track projects, goals, documentation, progress, and roadmaps with ease.',
    icon: Layers,
    color: 'cyan',
  },
  {
    title: 'AI Workspace',
    description: 'Work with AI across multiple tasks from a single, unified interface.',
    icon: Layout,
    color: 'blue',
  },
  {
    title: 'Research Engine',
    description: 'Search, analyze, summarize, and organize information instantly.',
    icon: Search,
    color: 'cyan',
  },
  {
    title: 'Automation System',
    description: 'Create workflows and automate repetitive tasks across your ecosystem.',
    icon: Zap,
    color: 'blue',
  },
  {
    title: 'Smart Organization',
    description: 'Manage notes, tasks, files, and knowledge in one intuitive place.',
    icon: FolderTree,
    color: 'cyan',
  },
  {
    title: 'Context Awareness',
    description: 'Maintain project and conversation context over time for better assistance.',
    icon: Eye,
    color: 'blue',
  },
  {
    title: 'Future Expansion',
    description: 'Built to support future AI capabilities and deep integrations.',
    icon: TrendingUp,
    color: 'cyan',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Engineered for Intelligence
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to master your digital world, powered by next-generation AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
            >
              <div
                className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center bg-${feature.color}-500/20 text-${feature.color}-400 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
