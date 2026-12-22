import React, { useEffect, useRef } from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  indeterminate?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    { indeterminate = false, label, description, className = '', disabled, 'aria-label': ariaLabel, ...props },
    forwardedRef
  ) => {
    const defaultRef = useRef<HTMLInputElement>(null);
    const ref = (forwardedRef as React.MutableRefObject<HTMLInputElement>) || defaultRef;

    useEffect(() => {
      if (ref.current) {
        ref.current.indeterminate = indeterminate;
      }
    }, [ref, indeterminate]);

    const resolvedAriaLabel = ariaLabel ?? (typeof label === 'string' ? label : undefined);

    const checkboxClass = [
      'sng-checkbox peer appearance-none absolute inset-0 m-0 w-11 h-11 rounded-sm border-0 bg-transparent cursor-pointer',
      'focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-accent',
      'disabled:cursor-not-allowed',
    ].join(' ');

    const indicatorClass = [
      'sng-checkbox__box pointer-events-none inline-flex items-center justify-center w-[18px] h-[18px] shrink-0 rounded-sm border-2 border-border-default bg-bg-elevated transition-colors duration-150',
      'peer-hover:border-border-strong',
      'peer-checked:bg-brand-primary peer-checked:border-brand-primary',
      indeterminate ? 'bg-brand-primary border-brand-primary' : 'peer-indeterminate:bg-brand-primary peer-indeterminate:border-brand-primary',
      'peer-disabled:bg-bg-base peer-disabled:border-border-subtle',
    ].join(' ');

    const inputElement = (
      <span className="relative inline-flex items-center justify-center w-11 h-11 shrink-0 align-middle">
        <input
          type="checkbox"
          ref={ref}
          disabled={disabled}
          aria-label={resolvedAriaLabel}
          className={checkboxClass}
          {...props}
        />
        <span aria-hidden="true" className={indicatorClass} />
        {indeterminate ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            className="pointer-events-none absolute w-3 h-3 text-text-inverse"
          >
            <path d="M2.5 6h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            className="pointer-events-none absolute w-3 h-3 text-text-inverse opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
          >
            <path d="M2.25 6.25L4.75 8.75L9.75 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
    );

    if (!label && !description) return inputElement;

    return (
      <label className={`flex items-center gap-1 min-h-11 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}>
        <div className="-ml-3 shrink-0">{inputElement}</div>
        <div className="flex flex-col">
          {label && <span className="text-sm font-semibold text-text-primary">{label}</span>}
          {description && <span className="text-xs text-text-secondary mt-0.5">{description}</span>}
        </div>
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';
