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

        <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Email Direct Card */}
          <motion.a
            href="mailto:brts2461@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group flex flex-col justify-between p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail size={26} />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-1">Direct Email</div>
              <div className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                brts2461@gmail.com <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </motion.a>

          {/* Social / Network Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden"
          >
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">Professional Networks</div>
              <div className="space-y-3">
                {[
                  { icon: <Github size={20} />, label: 'GitHub', sub: 'TonyBrTs', href: 'https://github.com/TonyBrTs' },
                  { icon: <Linkedin size={20} />, label: 'LinkedIn', sub: 'anthony-barrantes', href: 'https://www.linkedin.com/in/anthony-barrantes' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-blue-400">{social.icon}</div>
                      <div>
                        <div className="text-sm font-semibold text-white">{social.label}</div>
                        <div className="text-xs text-slate-400 font-mono">{social.sub}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer nombre={nombre} />
    </section>
  );
}
