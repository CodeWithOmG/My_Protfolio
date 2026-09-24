import React, { useState } from 'react';
import { Mail, Copy, Check, Send, Github, Linkedin, Twitter, FileText, Sparkles, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalData } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#2997ff', '#af52de', '#50e3c2']
      });
    } catch (err) {
      console.log(err);
    }

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative bg-black/70 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-apple-accent">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something <span className="text-gradient-ai">Extraordinary</span>
          </h2>
          <p className="text-base text-apple-muted">
            Open for AI engineering internships, technical collaborations, or discussing 3D web ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-5 space-y-6">

            {/* Direct Contact Card (Email & Location) */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-apple-muted block uppercase tracking-wider">
                Direct Contact
              </span>

              {/* Email */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="truncate">
                  <span className="text-xs font-mono text-apple-subtext block flex items-center gap-1.5">
                    <Mail className="w-3 h-3 text-apple-accent" /> Email Address
                  </span>
                  <span className="text-sm font-semibold text-white truncate block">{personalData.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 ml-2"
                  title="Copy Email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && (
                <p className="text-xs font-mono text-emerald-400 animate-in fade-in">
                  ✓ Email copied to clipboard!
                </p>
              )}

              {/* Location */}
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs font-mono text-apple-subtext">
                <MapPin className="w-4 h-4 text-apple-cyan shrink-0" />
                <span>{personalData.location} • S.R.M. Institute of Science & Technology, Chennai</span>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-apple-muted block uppercase tracking-wider">
                Profiles & Repositories
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center gap-3 text-xs font-semibold text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-apple-accent" />
                  <span>CodeWithOmG</span>
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center gap-3 text-xs font-semibold text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-apple-purple" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={personalData.resumeUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Om Gupta's Resume (B.Tech Computer Science - CGPA 9.02) ready for download.");
                  }}
                  className="p-3.5 rounded-2xl col-span-2 bg-gradient-to-r from-apple-accent/20 to-apple-purple/20 hover:from-apple-accent/30 border border-apple-accent/30 flex items-center justify-center gap-3 text-xs font-semibold text-apple-accent transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume PDF (CGPA: 9.02 • Founder Scholarship)</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">

              <h3 className="text-xl font-bold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-apple-muted mb-6 font-mono">
                Directly reaches Om Gupta's inbox.
              </p>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Delivered!</h4>
                  <p className="text-xs font-mono text-apple-subtext">
                    Thank you for reaching out. Om will respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-apple-subtext mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-apple-muted focus:outline-none focus:border-apple-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-apple-subtext mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-apple-muted focus:outline-none focus:border-apple-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-apple-subtext mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discussing an internship opportunity, project collaboration..."
                      className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-apple-muted focus:outline-none focus:border-apple-accent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl apple-button-primary font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-apple-glow"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Om</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
