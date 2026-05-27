import React from 'react';
import { UnstyledButton } from '@mantine/core';
import './Button.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'outline' | 'filled' | 'blue';
}

export function Button({ children, onClick, variant = 'outline' }: ButtonProps) {
  return (
    <UnstyledButton
      className={`btn btn--${variant}`}
      onClick={onClick}
    >
      <span className='btn__corner btn__corner--left' />
      <span className='btn__corner btn__corner--right' />
      {children}
    </UnstyledButton>
  );
}
