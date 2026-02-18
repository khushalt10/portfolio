"use client";

import { motion, useMotionValue, useSpring } from 'framer-motion';
import React, { useEffect } from 'react';

export const CustomCursor = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        window.addEventListener('mousemove', moveCursor);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-blue-500/50 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                }}
            />
            {/* Spotlight effect */}
            <motion.div
                className="fixed top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none z-0 hidden md:block"
                style={{
                    x: useMotionValue(cursorX.get() - 176), // Offset specifically handled in effect usually, simplified here
                    y: useMotionValue(cursorY.get() - 176),
                }}
            />
        </>
    );
};
