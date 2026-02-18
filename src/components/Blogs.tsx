"use client";

import { BlogCard } from '@/components/BlogCard';
import { Section } from '@/components/ui/Section';
import { MediumPost } from '@/lib/medium';
import React from 'react';

interface BlogsProps {
    blogs: MediumPost[];
}

export const Blogs: React.FC<BlogsProps> = ({ blogs }) => {
    if (blogs.length === 0) return null;

    return (
        <Section id="blogs" title="Latest Blogs" subtitle="My thoughts and tutorials on technology and development.">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                    <div key={blog.guid} className="h-full">
                        <BlogCard blog={blog} />
                    </div>
                ))}
            </div>

            <div className="text-center mt-12">
                <a
                    href="https://medium.com/@khushalthepane2000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white transition-all font-medium"
                >
                    Read More on Medium
                </a>
            </div>
        </Section>
    );
};
