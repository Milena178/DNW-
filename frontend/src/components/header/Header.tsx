import {
  Avatar,
  Text,
  Menu,
  Image,
  UnstyledButton,
  Group,
  Skeleton,
} from '@mantine/core';
import dicelogo from '../../assets/Dice-Logo.svg';
import classes from './Header.module.css';
import { authClient } from '../../api/authClient';
import { useNavigate, Link } from 'react-router';
import { Button } from '../global/button/Button';

export const Header = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    navigate('/');
  };

  return (
    <div className={classes.header}>
      <Group gap='xl'>
        <Link to='/'>
          <Image
            h={30}
            w='auto'
            fit='contain'
            src={dicelogo}
          />
        </Link>

        <Link
          to='/rules'
          className={classes.navLink}
        >
          Regelwerk
        </Link>
        <Link
          to={session ? '/dashboard' : '/login'}
          className={classes.navLink}
        >
          Deine Kampagnen
        </Link>
      </Group>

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
            offset={16}
            classNames={{ dropdown: classes.menuDropdown, item: classes.menuItem }}
          >
            <Menu.Target>
              <UnstyledButton>
                <Group gap='sm'>
                  <Text className={classes.userName}>{session.user.name}</Text>
                  <Avatar
                    src={session.user.image}
                    name={session.user.name} //Wenn kein Profilbild
                    color='darkblue'
                    radius='full'
                    size='md'
                  />
                </Group>
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item onClick={() => navigate('/profile')}>Mein Profil</Menu.Item>
              <Menu.Item onClick={() => navigate('/my-characters')}>
                Meine Charaktere
              </Menu.Item>

              <Menu.Item onClick={() => navigate('/campaigns/archived')}>
                Archivierte Kampagnen
              </Menu.Item>

              <Menu.Item>Einstellungen</Menu.Item>

              <Menu.Item
                className={classes.menuItemLogout}
                onClick={handleLogout}
              >
                Abmelden
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        ) : (
          <Button
            variant='blue'
            onClick={() => navigate('/login')}
          >
            Anmelden
          </Button>
        )}
      </div>
    </div>
  );
};
