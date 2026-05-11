'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  className = '',
  href,
  type = 'button',
}) => {
  const baseStyles =
    'font-semibold rounded-full transition-all duration-300 inline-flex items-center justify-center';

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary:
      'bg-primary text-white hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'border-2 border-primary text-primary hover:bg-primary hover:text-white disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'text-primary hover:bg-accent/50 disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const Element = href ? 'a' : 'button';

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Element
        href={href}
        type={href ? undefined : type}
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      >
        {children}
      </Element>
    </motion.div>
  );
};
