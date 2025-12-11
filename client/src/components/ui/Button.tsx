import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) => {
    const baseStyles = "rounded-lg font-medium transition-all duration-200 flex items-center justify-center";

    const variants = {
        primary: "bg-[#2563EB] text-white hover:bg-[#1E3A8A]",
        secondary: "bg-[#FACC15] text-[#0F172A] hover:bg-yellow-500",
        outline: "border-2 border-[#2563EB] text-[#2563EB] hover:bg-blue-50"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
