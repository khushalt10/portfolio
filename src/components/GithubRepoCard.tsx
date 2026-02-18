"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { GithubRepo } from '@/lib/github';
import { motion } from 'framer-motion';
import { GitFork, Star } from 'lucide-react';
import React from 'react';

interface GithubRepoCardProps {
    repo: GithubRepo;
}

export const GithubRepoCard: React.FC<GithubRepoCardProps> = ({ repo }) => {
    return (
        <GlassCard
            className="flex flex-col h-full cursor-pointer hover:border-blue-500/30 group p-6"
            onClick={() => window.open(repo.html_url, '_blank')}
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors truncate pr-2">
                    {repo.name}
                </h3>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                {repo.description || "No description available"}
            </p>

            <div className="flex items-center justify-between text-xs text-slate-500 mt-auto pt-4 border-t border-white/10">
                <div className="flex items-center gap-4">
                    {repo.language && (
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            {repo.language}
                        </div>
                    )}
                    <div className="flex items-center gap-1">
                        <Star size={14} />
                        {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1">
                        <GitFork size={14} />
                        {repo.forks_count}
                    </div>
                </div>
                <div>
                    {new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
            </div>
        </GlassCard>
    );
};
