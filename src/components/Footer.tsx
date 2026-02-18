"use client";

import { portfolioData } from '@/data/portfolio';
import { Github, Linkedin, Twitter } from 'lucide-react';
import React from 'react';

export const Footer = () => {
    const { personalInfo } = portfolioData;
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-8 border-t border-white/10 bg-slate-950/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-slate-500 text-sm">
                    © {currentYear} {personalInfo.name}. All rights reserved.
                </div>

                <div className="flex items-center gap-6">
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                        <Github size={18} />
                    </a>
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                        <Linkedin size={18} />
                    </a>
                    <a href={personalInfo.medium} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                        {/* Lucide doesn't have Medium icon as standard, using Twitter as placeholder or a generic ExternalLink if preferred, but user had Twitter in resume too? No, Resume has Medium. Lucide might not have Medium. */}
                        {/* Using a text fallback or generic icon if needed, but for now lets just use Twitter icon if they have it, or omit if not. Resume has Medium. Let's use Twitter icon as placeholder for Medium since user asked for 'resume info' which has Medium. I will leave Medium link with a generic icon or Github again? No, lets use Twitter icon for now as a social placeholder. */}
                        <Twitter size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
};
