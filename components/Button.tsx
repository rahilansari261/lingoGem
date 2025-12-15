import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost' | 'locked';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  disabled,
  ...props 
}) => {
  const baseStyles = "font-bold uppercase tracking-wider rounded-2xl transition-all transform active:scale-95 focus:outline-none flex items-center justify-center";
  
  const variants = {
    primary: "bg-lingo-green text-white border-b-4 border-lingo-green-dark active:border-b-0 active:translate-y-1",
    secondary: "bg-lingo-blue text-white border-b-4 border-lingo-blue-dark active:border-b-0 active:translate-y-1",
    danger: "bg-lingo-red text-white border-b-4 border-lingo-red-dark active:border-b-0 active:translate-y-1",
    outline: "bg-transparent text-gray-500 border-2 border-gray-300 border-b-4 hover:bg-gray-50 active:border-b-2 active:translate-y-0.5",
    ghost: "bg-transparent text-lingo-blue hover:bg-lingo-blue/10",
    locked: "bg-gray-200 text-gray-400 border-b-4 border-gray-300 cursor-not-allowed active:scale-100 active:border-b-4 active:translate-y-0"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const widthStyle = fullWidth ? "w-full" : "";
  const disabledStyle = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "";

  // Override for locked variant handling to prevent click effects
  const appliedVariant = disabled && variant !== 'locked' ? 'locked' : variant;

  return (
    <button 
      className={`${baseStyles} ${variants[appliedVariant]} ${sizes[size]} ${widthStyle} ${disabledStyle} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
