import {
  Avatar,
  Button,
  Card,
  Container,
  Divider,
  FileButton,
  Group,
  Loader,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useState, useEffect } from 'react';
import { useSession } from '../../api/authClient';
import { uploadAvatar } from '../../api/user';

export const ProfilePage = () => {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [isUploading, setIsUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (user?.image) {
      setAvatarUrl(user.image);
    }
  }, [user?.image]);

  const handleAvatarUpload = async (file: File | null) => {
    if (!file) return;

    setIsUploading(true);
    const response = await uploadAvatar(file);

    if (response.success && response.image) {
      setAvatarUrl(response.image);
    } else {
      console.error(response.message);
    }

    setIsUploading(false);
  };

  if (isPending) {
    return (
      <Container
        size='sm'
        mt='xl'
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <Loader color='blue' />
      </Container>
    );
  }

  if (!user) {
    return (
      <Container
        size='sm'
        mt='xl'
      >
        <Text
          c='red'
          ta='center'
        >
          Du bist nicht eingeloggt.
        </Text>
      </Container>
    );
  }

  return (
    <Container
      size='sm'
      mt='xl'
    >
      <Card
        withBorder
        shadow='sm'
        radius='md'
        p='xl'
      >
        <Title
          order={2}
          mb='xl'
        >
          Mein Profil
        </Title>

        <Group
          align='center'
          mb='xl'
        >
          <Avatar
            src={avatarUrl}
            name={user.name}
            size='xl'
            radius='100%'
            color='blue'
          />
          <Stack gap='xs'>
            <FileButton
              onChange={handleAvatarUpload}
              accept='image/png,image/jpeg'
            >
              {props => (
                <Button
                  {...props}
                  variant='light'
                  size='xs'
                  loading={isUploading}
                >
                  Profilbild ändern
                </Button>
              )}
            </FileButton>
          </Stack>
        </Group>

        <Divider mb='xl' />

        <Stack gap='md'>
          <div>
            <Text
              size='sm'
              fw={500}
              c='dimmed'
            >
              Name
            </Text>
            <Text
              size='lg'
              fw={500}
            >
              {user.name}
            </Text>
          </div>

          <div>
            <Text
              size='sm'
              fw={500}
              c='dimmed'
            >
              E-Mail
            </Text>
            <Text size='lg'>{user.email}</Text>
          </div>

          <div>
            <Text
              size='sm'
              fw={500}
              c='dimmed'
            >
              Mitglied seit
            </Text>
            <Text size='lg'>
              {new Date(user.createdAt).toLocaleDateString('de-DE', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
            </Text>
          </div>
        </Stack>
      </Card>
    </Container>
  );
};
