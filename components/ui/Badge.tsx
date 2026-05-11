'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const variantStyles = {
    primary: 'bg-accent text-primary',
    secondary: 'bg-secondary/20 text-secondary',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`badge ${variantStyles[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );
};
