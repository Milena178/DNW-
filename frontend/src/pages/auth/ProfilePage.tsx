import { Container, Divider, Loader, Text, Title } from '@mantine/core';
import { useSession } from '../../api/authClient';
import { StyledCard } from '../../components/global/styledCard/StyledCard';
import { ProfileAvatarConfig } from '../../components/auth/ProfileAvatarConfig';
import { ProfileDataSettings } from '../../components/auth/ProfileDataSettings';

export const ProfilePage = () => {
  const { data: session, isPending, refetch } = useSession();
  const user = session?.user;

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
        <ProfileAvatarConfig
          user={user}
          refetch={refetch}
        />

        <Divider
          my='xl'
          color='gold.9'
        />

        <ProfileDataSettings
          user={user}
          refetch={refetch}
        />
      </StyledCard>
    </Container>
  );
};
