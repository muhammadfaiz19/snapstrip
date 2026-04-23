import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" } : {}}
      className={`bg-white rounded-2xl p-6 border border-neutral-200/50 shadow-sm transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};
