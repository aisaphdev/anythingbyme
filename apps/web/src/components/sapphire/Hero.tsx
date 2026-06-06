'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Discord } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium inline-block mb-6 backdrop-blur-sm">
            Now in Private Beta
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
            Sapphire
          </h1>
          <h2 className="text-3xl md:text-5xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-white mb-8">
            The AI Operating System
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Sapphire combines intelligence, memory, automation, projects, research, and productivity
            into a single AI-powered platform designed for the future.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#waitlist"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Get Early Access <ChevronRight className="w-5 h-5" />
            </Link>
            <Link
              href="https://discord.gg/u8Y9GpeRjt"
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 backdrop-blur-md"
            >
              Join Community
            </Link>
          </div>

          <div className="mt-12">
            <Link
              href="https://discord.gg/u8Y9GpeRjt"
              target="_blank"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              1,240+ members joined this week
            </Link>
          </div>
        </motion.div>

        {/* Floating UI Elements Mockups */}
        <div className="mt-20 relative h-[400px] w-full hidden lg:block">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute left-0 top-0 w-80 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-blue-500" />
              </div>
              <div>
                <div className="h-2 w-24 bg-white/20 rounded mb-2" />
                <div className="h-2 w-16 bg-white/10 rounded" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full bg-white/5 rounded" />
              <div className="h-2 w-full bg-white/5 rounded" />
              <div className="h-2 w-3/4 bg-white/5 rounded" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="absolute left-1/2 -translate-x-1/2 top-20 w-[600px] h-96 p-1 rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/20 backdrop-blur-3xl shadow-2xl overflow-hidden"
          >
            <div className="w-full h-full bg-black/40 rounded-[22px] flex items-center justify-center">
              <div className="text-blue-400 font-mono text-lg animate-pulse">
                Initializing Sapphire OS...
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="absolute right-0 bottom-0 w-80 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
          >
            <div className="h-2 w-24 bg-blue-500/40 rounded mb-6" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded bg-white/10" />
                  <div className="h-2 flex-1 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
