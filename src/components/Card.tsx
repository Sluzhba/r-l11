import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  content?: string;
  imageUrl?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'outlined' | 'elevated';
  size?: 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  content,
  imageUrl,
  imageAlt,
  actions,
  onClick,
  className = '',
  variant = 'default',
  size = 'md'
}) => {
  const baseClasses = 'rounded-lg overflow-hidden transition-all duration-200';
  
  const variantClasses = {
    default: 'bg-white border border-gray-200',
    outlined: 'bg-white border-2 border-gray-300',
    elevated: 'bg-white shadow-lg hover:shadow-xl'
  };

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const cardClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
    onClick ? 'cursor-pointer hover:shadow-md' : ''
  } ${className}`;

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className={cardClasses} onClick={handleClick}>
      {/* Image */}
      {imageUrl && (
        <div className={`-m-${size === 'sm' ? '4' : size === 'md' ? '6' : '8'} mb-${size === 'sm' ? '4' : size === 'md' ? '6' : '8'}`}>
          <img
            src={imageUrl}
            alt={imageAlt || title || 'Card image'}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex-1">
        {title && (
          <h3 className={`font-bold text-gray-900 mb-2 ${
            size === 'sm' ? 'text-lg' : size === 'md' ? 'text-xl' : 'text-2xl'
          }`}>
            {title}
          </h3>
        )}

        {subtitle && (
          <p className={`text-gray-600 mb-3 ${
            size === 'sm' ? 'text-sm' : 'text-base'
          }`}>
            {subtitle}
          </p>
        )}

        {content && (
          <p className={`text-gray-700 leading-relaxed ${
            size === 'sm' ? 'text-sm' : 'text-base'
          }`}>
            {content}
          </p>
        )}
      </div>

      {/* Actions */}
      {actions && (
        <div className={`mt-${size === 'sm' ? '4' : size === 'md' ? '6' : '8'} pt-${size === 'sm' ? '4' : size === 'md' ? '6' : '8'} border-t border-gray-200`}>
          {actions}
        </div>
      )}
    </div>
  );
};

// Card Actions Component
export const CardActions: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {children}
    </div>
  );
};

// Card Button Component
export const CardButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
}> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = ''
}) => {
  const baseClasses = 'font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm'
  };

  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed' 
    : '';

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`;

  return (
    <button 
      className={buttonClasses} 
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Card;
