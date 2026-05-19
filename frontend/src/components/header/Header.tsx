import { Avatar, Title, Menu, UnstyledButton, Group, Image } from '@mantine/core';
import profilepicture from '../../assets/Profile.jpg';
import dicelogo from '../../assets/Dice-Logo.svg';
import classes from './Header.module.css';

export const Header = () => {
  return (
    <div className={classes.header}>
      <Image
        h={30}
        w='auto'
        fit='contain'
        src={dicelogo}
      />

      <div className={classes.userSection}>
        <Menu
          position='bottom-end'
          withinPortal
        >
          <Menu.Target>
            <UnstyledButton>
              <Group gap='sm'>
                <Title
                  order={4}
                  className={classes.userName}
                >
                  Sabine Weber
                </Title>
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
            <Menu.Item>Einstellungen</Menu.Item>
            <Menu.Divider />
            <Menu.Item>Abmelden</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </div>
    </div>
  );
};
