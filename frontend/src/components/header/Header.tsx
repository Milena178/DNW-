import { Avatar, Text, Menu, UnstyledButton, Group } from '@mantine/core';
import profilepicture from '../../assets/Profile.jpg';
import classes from './Header.module.css';

export const Header = () => {
  return (
    <div className={classes.header}>
      <Text className={classes.logo}>LOGO</Text>

      <div className={classes.userSection}>
        <Menu
          position='bottom-end'
          withinPortal
        >
          <Menu.Target>
            <UnstyledButton>
              <Group gap='sm'>
                <Text className={classes.userName}>Sabine Weber</Text>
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
            <Menu.Item color='red'>Abmelden</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </div>
    </div>
  );
};
