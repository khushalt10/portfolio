"use client";

import { GlassCard } from '@/components/ui/GlassCard';
import { MediumPost } from '@/lib/medium';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

interface BlogCardProps {
    blog: MediumPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
    // Extract image from description if thumbnail is missing or use a placeholder
    const imageUrl = blog.thumbnail || '/images/blog-placeholder.svg';

    // Clean up description (remove HTML tags for preview)
    const description = blog.description.replace(/<[^>]+>/g, '').substring(0, 150) + '...';

    return (
        <GlassCard
            className="flex flex-col h-full cursor-pointer hover:border-purple-500/30 group overflow-hidden p-0"
            hoverEffect={true}
            onClick={() => window.open(blog.link, '_blank')}
        >
            <div className="relative h-48 w-full overflow-hidden">
                {/* Using a simple img tag for external images to avoid Next.js Image config issues with unpredictable domains */}
                <img
                    src={imageUrl}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                        e.currentTarget.src = '/images/blog-placeholder.svg';
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                    {blog.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                    {description}
                </p>

                <div className="flex justify-between items-center text-xs text-slate-500 mt-auto pt-4 border-t border-white/10">
                    <span>{new Date(blog.pubDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <div className="flex items-center gap-1 text-purple-400 group-hover:translate-x-1 transition-transform">
                        Read More <ArrowUpRight size={14} />
                    </div>
                </div>
            </div>
        </GlassCard>
    );
};
