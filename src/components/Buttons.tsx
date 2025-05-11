import React from 'react'

export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className, ...props }) => (
    <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-[#fff8ef] bg-linear-to-br from-[#c97a4a] to-[#9b4f2d] shadow-lg shadow-[#00000040] hover:brightness-110 active:scale-95 transition-all ${className}`} {...props} >
        {children}
    </button>
);

export const GhostButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className, ...props }) => (
    <button className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border border-[#d9b46b]/25 bg-[#102130]/60 hover:bg-[#153042]/70 text-[#efe4d1] backdrop-blur-sm active:scale-95 transition ${className}`} {...props} >
        {children}
    </button>
);
