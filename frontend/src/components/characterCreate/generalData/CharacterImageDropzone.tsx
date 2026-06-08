import { Box, Center, Paper, rem, Stack, Title } from '@mantine/core';
import { ImageSquareIcon } from '@phosphor-icons/react';

export const CharacterImageDropzone = () => {
  return (
    <Paper
      withBorder
      p='md'
      radius='md'
      style={{ minHeight: rem(160), cursor: 'pointer', background: '#f8fafc' }}
    >
      <Center style={{ height: '100%' }}>
        <Stack
          align='center'
          gap='xs'
        >
          <ImageSquareIcon
            size={48}
            color='#adb5bd'
          />

          <Title
            order={5}
            c='dimmed'
          >
            Character Image
          </Title>

          <Box
            c='dimmed'
            style={{ fontSize: rem(13) }}
          >
            Drop or click to upload
          </Box>
        </Stack>
      </Center>
    </Paper>
  );
};
