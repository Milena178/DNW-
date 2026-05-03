import { Avatar } from '@mantine/core';
import profilepicture from '../assets/Profile.jpg';
import classes from './Header.module.css';

export const Header = () => {
  return (
    <div className={classes.header}>
      <span className={classes.logo}>LOGO</span>

      <div className={classes.userSection}>
        <div className={classes.userInfo}>
          <span className={classes.userName}>Sabine Weber</span>
          <span className={classes.logout}>Abmelden</span>
        </div>
        <Avatar
          src={profilepicture}
          radius='full'
          size='lg'
        />
      </div>
    </div>
  );
};
