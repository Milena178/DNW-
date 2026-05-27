import { Box, Title } from '@mantine/core';
import './StyledDivider.module.css';

export function StyledDivider() {
  return (
    <Box className='tdd'>
      <div className='tdd__ll' />
      <div className='tdd__rl' />
      <div className='tdd__sd-l' />
      <div className='tdd__sd-r' />
      <div className='tdd__ld' />
    </Box>
  );
}

export function StyledDividerWithLabel({ label = 'Divider-Label' }) {
  return (
    <Box className='tdd-labeled'>
      <div className='tdd-labeled__line' />
      <div className='tdd-labeled__diamond' />
      <Title
        order={2}
        component='span'
        className='tdd-labeled__text'
      >
        {label}
      </Title>
      <div className='tdd-labeled__diamond' />
      <div className='tdd-labeled__line' />
    </Box>
  );
}
