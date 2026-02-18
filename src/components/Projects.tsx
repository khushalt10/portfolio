"use client";

import { GithubRepoCard } from '@/components/GithubRepoCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { Section } from '@/components/ui/Section';
import { portfolioData } from '@/data/portfolio';
import { GithubRepo } from '@/lib/github';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';

interface ProjectsProps {
    repos: GithubRepo[];
}

export const Projects: React.FC<ProjectsProps> = ({ repos }) => {
    const { projects: staticProjects } = portfolioData;

    return (
        <Section id="projects" title="Featured Projects" subtitle="A selection of my recent work and open source contributions.">

            {/* GitHub Repos Grid */}
            {repos.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {repos.map((repo) => (
                        <GithubRepoCard key={repo.id} repo={repo} />
                    ))}
                </div>
            )}

            {/* Static Projects (Fallback or Additional) if no repos or just to show manual entries */}
            {repos.length === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {staticProjects.map((project, index) => (
                        <GlassCard key={index} className="h-full flex flex-col p-6 group cursor-pointer hover:border-blue-500/30">
                            {/* ... (existing static card content) ... */}
                            <div className="mb-4 flex justify-between items-start">
                                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                                    <ArrowUpRight size={24} />
                                </div>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-400 hover:text-white transition-colors"
                                >
                                    <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </a>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                {project.name}
                            </h3>

                            <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                                {project.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            )}

            <div className="text-center mt-12">
                <a
                    href="https://github.com/khushalt10"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white transition-all font-medium"
                >
                    View More on GitHub
                </a>
            </div>
        </Section>
    );
};
