/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function Button({ children, variant = 'primary', className = '', onClick, type = 'button' }: ButtonProps) {
  const baseStyles = 'px-8 py-3 font-display font-bold text-[11px] tracking-tight uppercase transition-all duration-200 flex items-center justify-center gap-2 rounded-none';
  
  const variants = {
    primary: 'bg-noee-yellow text-noee-slate-900 border border-noee-slate-900/5 shadow-sm active:scale-95',
    secondary: 'bg-noee-blue text-noee-white shadow-sm active:scale-95',
    outline: 'border border-noee-slate-100 text-noee-slate-600 bg-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
