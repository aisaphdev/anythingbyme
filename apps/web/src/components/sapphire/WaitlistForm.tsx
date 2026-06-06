'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { joinWaitlist } from '@/lib/actions/waitlist';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function WaitlistForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
    };

    const result = await joinWaitlist(data);

    if (result.error) {
      toast.error(result.error);
    } else {
      setSuccess(true);
      toast.success("Welcome to Sapphire. You're now on the waitlist.");
    }
    setLoading(false);
  }

  if (success) {
    return (
      <div className="text-center p-8 rounded-3xl bg-blue-600/10 border border-blue-500/20 backdrop-blur-xl">
        <h3 className="text-2xl font-bold text-white mb-2">You're on the list!</h3>
        <p className="text-blue-400">Welcome to Sapphire. We'll be in touch soon.</p>
      </div>
    );
  }

  return (
    <section id="waitlist" className="py-24 relative overflow-hidden">
      <div className="max-w-xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Join the Future</h2>
          <p className="text-gray-400 text-lg">
            Secure your spot in the next generation of AI productivity.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              placeholder="Your Name"
              className="w-full px-5 py-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder="name@company.com"
              className="w-full px-5 py-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Request Early Access'}
          </button>
          <p className="text-xs text-gray-500 text-center mt-4">
            By joining, you agree to our Terms of Service and Privacy Policy.
          </p>
        </form>
      </div>

      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}
