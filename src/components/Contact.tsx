"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { Section } from '@/components/ui/Section';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useState } from 'react';

export const Contact = () => {
    const { personalInfo } = portfolioData;
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        setTimeout(() => {
            alert('Message sent! (Simulation)');
            setIsSubmitting(false);
            setFormData({ name: '', email: '', message: '' });
        }, 1500);
    };

    return (
        <Section id="contact" title="Get In Touch" subtitle="Have a project in mind or just want to say hi? I'd love to hear from you.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">

                {/* Contact Info */}
                <div className="space-y-6">
                    <GlassCard className="p-6">
                        <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 text-slate-300 hover:text-white group transition-colors">
                                <div className="p-3 rounded-full bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Email</div>
                                    <div className="font-medium">{personalInfo.email}</div>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="p-3 rounded-full bg-purple-500/10 text-purple-400">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Phone</div>
                                    <div className="font-medium">{personalInfo.phone}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="p-3 rounded-full bg-green-500/10 text-green-400">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Location</div>
                                    <div className="font-medium">{personalInfo.location}</div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Contact Form */}
                <GlassCard className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-1">Message</label>
                            <textarea
                                id="message"
                                required
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600 resize-none"
                                placeholder="Your message..."
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Sending...' : (
                                <>
                                    Send Message
                                    <Send size={16} />
                                </>
                            )}
                        </button>
                    </form>
                </GlassCard>
            </div>
        </Section>
    );
};
