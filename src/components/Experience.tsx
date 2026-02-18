"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { Section } from '@/components/ui/Section';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import React from 'react';

export const Experience = () => {
    const { experience } = portfolioData;

    return (
        <Section id="experience" title="Work Experience" subtitle="My professional journey and key achievements in the tech industry.">
            <div className="relative border-l-2 border-white/10 ml-3 md:ml-6 space-y-12">
                {experience.map((job, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="relative pl-8 md:pl-12"
                    >
                        {/* Timeline Dot */}
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                        <GlassCard className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                                    <div className="flex items-center gap-2 text-blue-400 font-medium">
                                        <Briefcase size={16} />
                                        {job.company}
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3 text-sm text-slate-400">
                                    <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full">
                                        <Calendar size={14} />
                                        {job.duration}
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full">
                                        <MapPin size={14} />
                                        {job.location}
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-300 italic mb-4 border-l-2 border-white/10 pl-4">
                                "{job.description}"
                            </p>

                            <ul className="space-y-2">
                                {job.achievements.map((achievement, i) => (
                                    <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                                        <span className="text-blue-500 mt-1.5">•</span>
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};
