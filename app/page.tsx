"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Zap, MessageSquare, Mic, Settings, Mail, ArrowRight } from 'lucide-react';

const AetherAI = () => {
  const [activePage, setActivePage] = useState('overview');
  const scrollContainerRef = useRef(null);

  const pages = [
    { id: 'overview', label: 'Overview' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="bg-gradient-to-b from-[#0a0a0a] via-[#0f0f1a] to-[#0a0a0a] text-[#f8fafc] min-h-screen font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        * { font-family: 'Inter', sans-serif; }
        body { background: linear-gradient(to bottom, #0a0a0a, #0f0f1a, #0a0a0a); }
      `}</style>

      {/* Floating Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 backdrop-blur-xl bg-slate-800/60 border border-slate-700 rounded-full px-8 py-3 shadow-lg">
        <div className="flex items-center gap-8">
          <div className="text-xl font-semibold bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent tracking-tight">
            Aimxol
          </div>
          <div className="flex gap-6">
            {pages.map(page => (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id)}
                className={`text-sm transition-all duration-300 ${
                  activePage === page.id
                    ? 'text-indigo-400 font-medium'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <AnimatePresence mode="wait">
        {activePage === 'overview' && <OverviewPage key="overview" setActivePage={setActivePage} />}
        {activePage === 'products' && <ProductsPage key="products" />}
        {activePage === 'contact' && <ContactPage key="contact" />}
      </AnimatePresence>
    </div>
  );
};

const OverviewPage = ({ setActivePage }: { setActivePage: (page: string) => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                Intelligence
              </span>
              <span className="block text-white mt-2">Reimagined</span>
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Enterprise-grade AI agents that transform customer interactions into measurable growth
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => setActivePage('products')}
            className="group px-8 py-4 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full font-medium text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 flex items-center gap-2 mx-auto cursor-pointer"
          >
            Explore Solutions
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
              Why Choose <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Aimxol</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto">
              Three powerful reasons to transform your business with Aimxol
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: '70% Efficiency',
                description: 'Reduce operational overhead with intelligent automation that learns and adapts to your business',
                gradient: 'from-indigo-500 to-purple-500'
              },
              {
                icon: MessageSquare,
                title: 'Infinite Scale',
                description: 'Handle unlimited concurrent conversations without compromising quality or response time',
                gradient: 'from-cyan-400 to-blue-500'
              },
              {
                icon: Settings,
                title: 'Self-Learning',
                description: 'Neural architectures that evolve with every interaction, continuously improving performance',
                gradient: 'from-indigo-500 to-cyan-400'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{item.title}</h3>
                <p className="text-slate-300 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ProductsPage = () => {
  const products = [
    {
      icon: Mic,
      title: 'Voice Agents',
      description: 'Real-time low-latency voice synthesis with natural conversational flow and emotion detection',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: MessageSquare,
      title: 'Chat Agents',
      description: 'Logic-based workflows with intelligent lead capture and qualification systems',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Settings,
      title: 'Custom Solutions',
      description: 'Tailored LLM fine-tuning for enterprise data with complete security and compliance',
      gradient: 'from-indigo-500 to-cyan-400'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-6 py-32"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
            Our <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Products</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Enterprise-grade AI solutions designed to transform your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <product.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">{product.title}</h3>
              <p className="text-slate-300 leading-relaxed">{product.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ContactPage = () => {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    setStatus('loading');
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message
        })
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus('comingsoon');
      }
    } catch {
      setStatus('comingsoon');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-6 py-32"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold mb-20 text-center tracking-tight text-white"
        >
          Let's <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Connect</span>
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-6 tracking-tight text-white">Get in Touch</h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Ready to transform your business with AI? Our team is here to help you build the perfect solution.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Team</div>
                  <a href="mailto:teams@aimxol.com" className="text-lg text-white hover:text-indigo-400 transition-colors">
                    teams@aimxol.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-lg text-white placeholder-slate-500 focus:outline-none transition-all duration-300"
                  style={{
                    borderBottomColor: focusedField === 'name' ? '#6366f1' : '',
                    boxShadow: focusedField === 'name' ? '0 1px 0 0 #6366f1' : ''
                  }}
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-lg text-white placeholder-slate-500 focus:outline-none transition-all duration-300"
                  style={{
                    borderBottomColor: focusedField === 'email' ? '#22d3ee' : '',
                    boxShadow: focusedField === 'email' ? '0 1px 0 0 #22d3ee' : ''
                  }}
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Company"
                  onFocus={() => setFocusedField('company')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-lg text-white placeholder-slate-500 focus:outline-none transition-all duration-300"
                  style={{
                    borderBottomColor: focusedField === 'company' ? '#6366f1' : '',
                    boxShadow: focusedField === 'company' ? '0 1px 0 0 #6366f1' : ''
                  }}
                />
              </div>

              <div>
                <textarea
                  placeholder="Your Message"
                  rows={4}"
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-lg text-white placeholder-slate-500 focus:outline-none resize-none transition-all duration-300"
                  style={{
                    borderBottomColor: focusedField === 'message' ? '#22d3ee' : '',
                    boxShadow: focusedField === 'message' ? '0 1px 0 0 #22d3ee' : ''
                  }}
                />
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  alert('Message sent! (Demo mode)');
                }}
                className="group w-full px-8 py-4 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Send Message
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AetherAI;
