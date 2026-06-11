import React from 'react';
import { UnstyledButton } from '@mantine/core';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'outline' | 'filled' | 'blue';
  type?: 'submit' | 'button';
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  children,
  onClick,
  variant = 'outline',
  type = 'button',
  loading = false,
  disabled = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <UnstyledButton
      className={`btn btn--${variant}`}
      onClick={onClick}
      type={type}
      disabled={isDisabled}
    >
      <span className='btn__corner btn__corner--left' />
      <span className='btn__corner btn__corner--right' />
      {children}
    </UnstyledButton>
  );
}
