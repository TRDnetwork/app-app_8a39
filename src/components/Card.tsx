import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  header,
  footer,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-xl border border-[#6b5e53]/10 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
    >
      {(title || header) && (
        <div className="px-5 pt-5 pb-3 border-b border-[#6b5e53]/10">
          {title ? (
            <h3 className="text-lg font-semibold text-[#1a2e1a]">{title}</h3>
          ) : (
            header
          )}
        </div>
      )}
      <div className="p-5">{children}</div>
      {footer && (
        <div className="px-5 pt-3 pb-5 border-t border-[#6b5e53]/10">{footer}</div>
      )}
    </div>
  );
};