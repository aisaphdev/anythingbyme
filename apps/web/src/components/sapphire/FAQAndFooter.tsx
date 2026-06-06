'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    question: 'What is Sapphire?',
    answer:
      'Sapphire is an AI Operating System designed to unify intelligence, memory, organization, automation, and productivity into a single platform. It acts as a digital operating environment for individuals and teams.',
  },
  {
    question: 'What makes Sapphire different?',
    answer:
      'Unlike standalone chatbots, Sapphire integrates deeply with your projects, files, and workflows. It maintains long-term memory and context awareness across all your tasks, making it a true partner in your work.',
  },
  {
    question: 'Will Sapphire be free?',
    answer:
      'We will offer a powerful free tier for individuals. For advanced features, higher usage limits, and team collaboration, we will have premium subscription plans.',
  },
  {
    question: 'When will Sapphire launch?',
    answer:
      'We are currently in private beta. We plan to roll out early access to our waitlist over the coming months, followed by a public release in late 2026.',
  },
  {
    question: 'Can I join early access?',
    answer:
      'Yes! Simply sign up on our waitlist above. We are onboarding new users every week based on their specific use cases.',
  },
  {
    question: 'How do I join the community?',
    answer:
      'Our primary community hub is on Discord. You can join via the link in our hero section or footer to chat with the devs and other early adopters.',
  },
];

export default function FAQAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section id="faq" className="py-32 bg-black/50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold text-white mb-6">Sapphire</div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                The AI Operating System. One Intelligence. Unlimited Possibilities. Building the
                future of digital environments.
              </p>
              <div className="flex gap-4">
                <Link
                  href="https://discord.gg/u8Y9GpeRjt"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all"
                >
                  <span className="text-sm font-bold">D</span>
                </Link>
                <Link
                  href="#"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all"
                >
                  <span className="text-sm font-bold">X</span>
                </Link>
                <Link
                  href="#"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all"
                >
                  <span className="text-sm font-bold">G</span>
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                Platform
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <Link href="#features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="hover:text-white transition-colors">
                    How it Works
                  </Link>
                </li>
                <li>
                  <Link href="#ecosystem" className="hover:text-white transition-colors">
                    Ecosystem
                  </Link>
                </li>
                <li>
                  <Link href="#waitlist" className="hover:text-white transition-colors">
                    Early Access
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">
                Company
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://discord.gg/u8Y9GpeRjt"
                    className="hover:text-white transition-colors"
                  >
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xs text-gray-500">
              © 2026 Sapphire AI. All rights reserved. Built with precision.
            </div>
            <div className="flex gap-8 text-xs text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">
                Security
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Status
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
