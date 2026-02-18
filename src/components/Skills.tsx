"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { Section } from '@/components/ui/Section';
import { TiltCard } from '@/components/ui/TiltCard';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import React from 'react';

export const Skills = () => {
    const { skills } = portfolioData;

    return (
        <Section id="skills" title="Technical Skills" subtitle="Technologies and tools I work with to build scalable solutions.">
            <div className="flex justify-center perspective-1000">
                <TiltCard className="w-full max-w-4xl mx-auto">
                    <GlassCard className="p-8 md:p-10 text-center h-full">
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    whileHover={{ scale: 1.1, rotate: 2 }}
                                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 font-medium hover:bg-white/10 hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all cursor-default"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </GlassCard>
                </TiltCard>
            </div>
        </Section>
    );
};
