"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export const Hero = () => {
    const { personalInfo } = portfolioData;

    const socialLinks = [
        { icon: Github, href: personalInfo.github, label: 'GitHub' },
        { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
        { icon: Twitter, href: '#', label: 'Twitter' }, // Placeholder if not in data
        { icon: Mail, href: `mailto:${personalInfo.email} `, label: 'Email' },
    ];

    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.5,
                staggerChildren: 0.08,
            },
        },
    };

    const letter = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
        },
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center py-20 px-4 relative overflow-hidden">


            <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                        Available for hire
                    </div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                        variants={sentence}
                        initial="hidden"
                        animate="visible"
                    >
                        Hi, I'm <br />
                        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            {personalInfo.name.split("").map((char, index) => (
                                <motion.span key={index} variants={letter}>
                                    {char}
                                </motion.span>
                            ))}
                        </span>
                    </motion.h1>

                    <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-6">
                        {personalInfo.title}
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg backdrop-blur-sm bg-slate-900/30 p-2 rounded-lg">
                        {personalInfo.summary}
                    </p>

                    <div className="flex gap-4 mb-8">
                        {socialLinks.map((social) => (
                            <MagneticButton key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all block"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            </MagneticButton>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 text-slate-400 text-sm">
                        <div className="flex items-center gap-2">
                            <MapPin size={16} className="text-blue-400" />
                            {personalInfo.location}
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail size={16} className="text-purple-400" />
                            {personalInfo.email}
                        </div>
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative perspective-1000"
                >
                    <motion.div
                        className="aspect-square rounded-full overflow-hidden border-4 border-white/10 shadow-2xl bg-slate-800 relative z-10 max-w-md mx-auto"
                        whileHover={{ rotateY: 15, rotateX: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                        <Image
                            src="/images/Gemini_Generated_Image_fy2k03fy2k03fy2k.png"
                            alt={personalInfo.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                    {/* Decorative elements */}
                    <div className="absolute top-1/4 -right-10 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />
                    <div className="absolute -bottom-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-700" />

                    <GlassCard className="absolute top-10 -left-6 md:left-0 p-4 max-w-[200px] hidden md:block z-20" hoverEffect={false}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">4+</div>
                            <div className="text-xs text-slate-300">Years of<br />Experience</div>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </section>
    );
};
