import { cn } from '@/lib/utils';
import React from 'react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    id: string;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
    id,
    title,
    subtitle,
    children,
    className,
    ...props
}) => {
    return (
        <section
            id={id}
            className={cn('py-20 px-4 md:px-8 max-w-7xl mx-auto', className)}
            {...props}
        >
            <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 inline-block relative">
                    {title}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-50 blur-sm" />
                </h2>
                {subtitle && (
                    <p className="text-slate-400 mt-2 max-w-2xl mx-auto">{subtitle}</p>
                )}
            </div>
            {children}
        </section>
    );
};
