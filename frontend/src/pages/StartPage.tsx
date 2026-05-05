import { Button, Text, Title, Image } from '@mantine/core';
import { useNavigate } from 'react-router';
import ExamplePicture from '../assets/Startpage-picture.png';
import classes from './StartPage.module.css';

export const StartPage = () => {
  const navigate = useNavigate();
  return (
    <div className={classes.container}>
      <div className={classes.group}>
        <div className={classes.textSection}>
          <Title
            order={2}
            className={classes.title}
          >
            Bereit für das Abenteuer?
          </Title>

          <Text className={classes.text}>
            <Text
              component='span'
              className={classes.highlight}
            >
              Alle Kampagnen
            </Text>
            , Welten und Spielerinfos sind sicher verwahrt und sofort einsatzbereit.
            Verschwende keine Zeit mit Suchen und starte direkt dort wo ihr aufgehört habt
            oder lege mit wenigen Klicks eine völlig
            <Text
              component='span'
              className={classes.highlight}
            >
              {' '}
              neue Kampagne{' '}
            </Text>{' '}
            an. Behalte die volle Kontrolle über jedes Detail deiner Geschichte.
          </Text>

          <Button onClick={() => navigate('/campaigns')}>Deine Kampagnen</Button>
        </div>
        <Image
          src={ExamplePicture}
          className={classes.image}
          alt=''
        />
      </div>
    </div>
  );
};
