import {
  Avatar,
  Text,
  Menu,
  Image,
  UnstyledButton,
  Group,
  Button,
  Skeleton,
} from '@mantine/core';
import profilepicture from '../../assets/Profile.jpg';
import dicelogo from '../../assets/Dice-Logo.svg';
import classes from './Header.module.css';
import { authClient } from '../../api/authClient';
import { useNavigate, Link } from 'react-router';

export const Header = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    navigate('/');
  };

  return (
    <div className={classes.header}>
      <Link to='/'>
        <Image
          h={30}
          w='auto'
          fit='contain'
          src={dicelogo}
        />
      </Link>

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
                    size='md'
                  />
                </Group>
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item>Mein Profil</Menu.Item>
              <Menu.Item>Meine Charaktere</Menu.Item>

              <Menu.Item onClick={() => navigate('/campaigns/archived')}>
                Archivierte Kampagnen
              </Menu.Item>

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
