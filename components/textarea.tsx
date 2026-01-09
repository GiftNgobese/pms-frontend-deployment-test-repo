'use client';

import React, { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#333333] mb-1">
            {label}
            {props?.required && <span className="text-[#dc3545] ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-3 py-2 border rounded-lg text-[#333333] placeholder:text-[#666666]',
            'focus:outline-none focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent',
            'disabled:bg-gray-100 disabled:cursor-not-allowed',
            'resize-vertical min-h-[100px]',
            error ? 'border-[#dc3545]' : 'border-gray-300',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-[#dc3545]">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-[#666666]">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
