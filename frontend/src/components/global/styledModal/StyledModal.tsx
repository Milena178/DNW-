import React from 'react';
import { Modal, ActionIcon, Title } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import styles from './StyledModal.module.css';

interface StyledModalProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: string | number;
}

export function StyledModal({
  opened,
  onClose,
  title,
  children,
  size = 'md',
}: StyledModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      centered
      padding={0}
      size={size}
      radius={0}
      lockScroll={false}
      classNames={{
        content: styles.content,
        overlay: styles.overlay,
        inner: styles.inner,
      }}
    >
      <div className={styles.card}>
        {/* Art-Deco Ecken */}
        <div className={`${styles.corner} ${styles.topLeft}`} />
        <div className={`${styles.corner} ${styles.topRight}`} />
        <div className={`${styles.corner} ${styles.bottomLeft}`} />
        <div className={`${styles.corner} ${styles.bottomRight}`} />

        {/* Header mit Titel + Close */}
        <div className={styles.header}>
          <Title
            order={2}
            className={styles.title}
          >
            {title}
          </Title>
          <ActionIcon
            variant='transparent'
            onClick={onClose}
            className={styles.closeButton}
          >
            <IconX size={18} />
          </ActionIcon>
        </div>

        <div className={styles.body}>{children}</div>
      </div>
    </Modal>
  );
}
