import React from 'react';

interface InputProps {
  label: string;
  id: string;
  type?: 'text' | 'email' | 'password' | 'textarea';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  className = '',
}) => {
  const baseLabelClass = 'block text-sm font-medium text-[#1a2e1a] mb-1';
  const baseInputClass =
    'w-full rounded-md border border-[#6b5e53]/30 bg-white px-3 py-2 text-[#1a2e1a] placeholder-[#6b5e53]/60 focus:outline-none focus:ring-2 focus:ring-[#e66000] focus:border-transparent transition-shadow';

  const inputElement =
    type === 'textarea' ? (
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={4}
        className={`${baseInputClass} resize-none ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      />
    ) : (
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`${baseInputClass} ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      />
    );

  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={id} className={baseLabelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {inputElement}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};