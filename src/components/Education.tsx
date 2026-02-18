"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { Section } from '@/components/ui/Section';
import { portfolioData } from '@/data/portfolio';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import React from 'react';

export const Education = () => {
    const { education, certificates } = portfolioData;

    return (
        <Section id="education" title="Education & Certifications" subtitle="My academic background and professional qualifications.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Education Column */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white flex items-center gap-2 mb-4">
                        <GraduationCap className="text-blue-400" />
                        Education
                    </h3>
                    {education.map((edu, index) => (
                        <GlassCard key={index} className="p-6">
                            <h4 className="text-lg font-bold text-white mb-1">{edu.degree}</h4>
                            <p className="text-blue-400 text-sm mb-2">{edu.institution}</p>
                            <div className="flex justify-between text-xs text-slate-400 mt-4 border-t border-white/10 pt-4">
                                <span>{edu.duration}</span>
                                <span>{edu.location}</span>
                            </div>
                            {edu.gpa && (
                                <div className="mt-2 text-xs font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded inline-block">
                                    {edu.gpa}
                                </div>
                            )}
                        </GlassCard>
                    ))}
                </div>

                {/* Certificates Column */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white flex items-center gap-2 mb-4">
                        <Award className="text-purple-400" />
                        Certifications
                    </h3>
                    {certificates.map((cert, index) => (
                        <GlassCard key={index} className="p-6 hover:border-purple-500/30 group">
                            <h4 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                                {cert.name}
                            </h4>
                            <div className="flex justify-between items-center text-sm mt-3">
                                <span className="text-slate-400">{cert.issuer}</span>
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-blue-400 hover:text-blue-300 underline underline-offset-4"
                                >
                                    View Credential
                                </a>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </Section>
    );
};
