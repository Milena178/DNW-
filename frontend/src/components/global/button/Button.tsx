import React from 'react';
import { UnstyledButton } from '@mantine/core';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'outline' | 'filled';
  type?: 'submit' | 'button';
  loading?: boolean;
}

export function Button({
  children,
  onClick,
  variant = 'outline',
  type = 'button',
}: ButtonProps) {
  return (
    <UnstyledButton
      className={`btn btn--${variant}`}
      onClick={onClick}
      type={type}
    >
      <span className='btn__corner btn__corner--left' />
      <span className='btn__corner btn__corner--right' />
      {children}
    </UnstyledButton>
  );
}
