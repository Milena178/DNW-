import { Card, type CardProps as MantineCardProps } from '@mantine/core';
import styles from './StyledCard.module.css';

interface StyledCardProps extends MantineCardProps {
  variant?: 'normal' | 'simple';
}

export function StyledCard({ variant = 'normal', children, ...props }: StyledCardProps) {
  return (
    <Card
      className={`${styles.card} ${styles[`card--${variant}`]}`}
      {...props}
    >
      {children}
    </Card>
  );
}
