import { Card, type CardProps as MantineCardProps } from '@mantine/core';
import styles from './StyledCard.module.css';

interface StyledCardProps extends MantineCardProps {
  variant?: 'normal' | 'simple';
  className?: string;
}

export function StyledCard({
  variant = 'normal',
  children,
  className,
  ...props
}: StyledCardProps) {
  return (
    <Card
      className={`${styles.card} ${styles[`card--${variant}`]} ${className ?? ''}`}
      {...props}
    >
      {children}
    </Card>
  );
}
