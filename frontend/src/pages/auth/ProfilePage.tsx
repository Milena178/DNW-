import {
  Avatar,
  Container,
  Divider,
  FileButton,
  Group,
  Loader,
  Stack,
  Text,
  Title,
  ThemeIcon,
} from '@mantine/core';
import { IconUser, IconMail, IconCalendar } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import { useSession } from '../../api/authClient';
import { uploadAvatar } from '../../api/user';
import { StyledCard } from '../../components/global/styledCard/StyledCard';
import { Button } from '../../components/global/button/Button';

export const ProfilePage = () => {
  const { data: session, isPending, refetch } = useSession();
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
      await refetch();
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
        style={{ display: 'flex', justifyContent: 'flex-start' }}
      >
        <Loader color='gold.4' />
      </Container>
    );
  }

  if (!user) {
    return (
      <Container
        size='sm'
        mt='xl'
      >
        <StyledCard>
          <Text
            c='error.5'
            ta='left'
          >
            Du bist nicht eingeloggt.
          </Text>
        </StyledCard>
      </Container>
    );
  }

  return (
    <Container
      size='sm'
      mt='xl'
    >
      <div>
        <Title
          order={2}
          c='gold.4'
        >
          Mein Profil
        </Title>
      </div>
      <StyledCard
        withBorder
        shadow='sm'
        radius='md'
        p='xl'
      >
        <Stack
          gap='xl'
          ta='left'
        >
          <Group
            align='center'
            gap='lg'
          >
            <Avatar
              src={avatarUrl}
              name={user.name}
              size={120}
              radius='100%'
              color='gold.5'
            />

            <FileButton
              onChange={handleAvatarUpload}
              accept='image/png,image/jpeg'
            >
              {props => (
                <div {...props}>
                  <Button
                    variant='outline'
                    loading={isUploading}
                  >
                    Profilbild ändern
                  </Button>
                </div>
              )}
            </FileButton>
          </Group>
        </Stack>

        <Divider
          my='xl'
          color='gold.9'
        />

        <Stack
          gap='xl'
          ta='left'
        >
          <Group
            wrap='nowrap'
            gap='lg'
          >
            <ThemeIcon
              size='xl'
              variant='light'
              color='gold.4'
              radius='xs'
            >
              <IconUser stroke={1.5} />
            </ThemeIcon>
            <div>
              <Text
                size='xs'
                fw={600}
                c='gold.7'
                tt='uppercase'
              >
                Benutzername
              </Text>
              <Text
                size='xl'
                fw={500}
                c='gold.4'
              >
                {user.name}
              </Text>
            </div>
          </Group>

          <Group
            wrap='nowrap'
            gap='lg'
          >
            <ThemeIcon
              size='xl'
              variant='light'
              color='gold.4'
              radius='xs'
            >
              <IconMail stroke={1.5} />
            </ThemeIcon>
            <div>
              <Text
                size='xs'
                fw={600}
                c='gold.7'
                tt='uppercase'
              >
                E-Mail Adresse
              </Text>
              <Text
                size='xl'
                c='gold.4'
              >
                {user.email}
              </Text>
            </div>
          </Group>

          <Group
            wrap='nowrap'
            gap='lg'
          >
            <ThemeIcon
              size='xl'
              variant='light'
              color='gold.4'
              radius='xs'
            >
              <IconCalendar stroke={1.5} />
            </ThemeIcon>
            <div>
              <Text
                size='xs'
                fw={600}
                c='gold.7'
                tt='uppercase'
              >
                Mitglied seit
              </Text>
              <Text
                size='xl'
                c='gold.4'
              >
                {new Date(user.createdAt).toLocaleDateString('de-DE', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
            </div>
          </Group>
        </Stack>
      </StyledCard>
    </Container>
  );
};
