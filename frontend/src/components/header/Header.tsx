import {
  Avatar,
  Text,
  Menu,
  UnstyledButton,
  Group,
  Button,
  Skeleton,
} from '@mantine/core';
import profilepicture from '../../assets/Profile.jpg';
import classes from './Header.module.css';
import { authClient } from '../../api/authClient';
import { useNavigate } from 'react-router';

export const Header = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    navigate('/');
  };

  return (
    <div className={classes.header}>
      <Text className={classes.logo}>LOGO</Text>

      <div className={classes.userSection}>
        {isPending ? (
          <Group gap='sm'>
            <Skeleton
              height={20}
              width={100}
              radius='md'
            />
            <Skeleton
              height={40}
              circle
            />
          </Group>
        ) : session ? (
          <Menu
            position='bottom-end'
            withinPortal
          >
            <Menu.Target>
              <UnstyledButton>
                <Group gap='sm'>
                  <Text className={classes.userName}>{session.user.name}</Text>
                  <Avatar
                    src={profilepicture}
                    radius='full'
                    size='lg'
                  />
                </Group>
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item>Mein Profil</Menu.Item>
              <Menu.Item>Meine Charaktere</Menu.Item>
              <Menu.Item>Einstellungen</Menu.Item>
              <Menu.Divider />
              <Menu.Item
                color='red'
                onClick={handleLogout}
              >
                Abmelden
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        ) : (
          <Button
            variant='light'
            onClick={() => navigate('/login')}
          >
            Anmelden
          </Button>
        )}
      </div>
    </div>
  );
};
