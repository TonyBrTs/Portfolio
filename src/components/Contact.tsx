'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, ArrowUpRight, Github, Linkedin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/Footer';

export default function Contact({ nombre }: { nombre: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulación de envío exitoso
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-between relative overflow-hidden bg-[#0a0a0b] text-white z-0 pt-24"
    >
      {/* Background Glow Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-15%] w-[85%] md:w-[55%] h-[40%] md:h-[55%] bg-blue-600/35 md:bg-blue-600/30 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />
        <div className="absolute top-[25%] right-[-15%] w-[80%] md:w-[50%] h-[40%] md:h-[50%] bg-purple-600/35 md:bg-purple-600/30 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />
        <div className="absolute bottom-[-10%] left-[10%] w-[75%] md:w-[45%] h-[35%] md:h-[45%] bg-indigo-500/30 md:bg-indigo-500/25 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1.5px, transparent 0)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-24 relative z-10 flex flex-col justify-center py-12">
        {/* Header */}
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20"
          >
            Get In Touch
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mt-4 leading-normal pb-2"
          >
            Let&apos;s build something <span className="bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent pb-2 inline-block">extraordinary</span> together.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-slate-400 text-lg leading-relaxed">
              Have a project in mind, a opportunity to discuss, or just want to connect? Feel free to reach out directly or send a message.
            </p>

            <div className="space-y-6 pt-4">
              <a
                href="mailto:brts2461@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Email</div>
                  <div className="text-white font-semibold flex items-center gap-1 group-hover:text-blue-400 transition-colors">
                    Send an Email <ArrowUpRight size={16} />
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <MapPin size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Location</div>
                  <div className="text-white font-semibold">Remote / Worldwide</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-6">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">Connect</div>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com/TonyBrTs' },
                  { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/anthony-barrantes' },
                  { icon: <MessageSquare size={20} />, label: 'WhatsApp', href: 'https://wa.me' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all flex items-center gap-2 text-sm font-medium"
                  >
                    {social.icon}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl relative"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center flex flex-col items-center justify-center space-y-4"
              >
                <CheckCircle2 size={56} className="text-green-400 animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
                <p className="text-slate-400 text-sm max-w-sm">
                  Thank you for reaching out. I will get back to you as soon as possible.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-blue-500/20"
                >
                  Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <Footer nombre={nombre} />
    </section>
  );
}
