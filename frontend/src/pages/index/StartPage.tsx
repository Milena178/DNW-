import { Button, Text, Title, Image } from '@mantine/core';
import { useNavigate } from 'react-router';
import DiceSword from '../../assets/Dice-Sword.svg';
import classes from './StartPage.module.css';
import { authClient } from '../../api/authClient';

export const StartPage = () => {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const handleStartButtonClick = () => {
    if (session) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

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
            Alle Kampagnen, Welten und
            Spielerinfos sind sicher verwahrt und sofort einsatzbereit. Verschwende keine
            Zeit mit Suchen und starte direkt dort wo ihr aufgehört habt oder lege mit
            wenigen Klicks eine völlig
            neue Kampagne an. Behalte die
            volle Kontrolle über jedes Detail deiner Geschichte.
          </Text>

          <Button
            onClick={handleStartButtonClick}
            loading={isPending}
          >
            {session ? 'Deine Kampagnen' : 'Jetzt Einloggen & Starten'}
          </Button>
        </div>

        <Image
          src={DiceSword}
          className={classes.image}
          alt=''
          h={750}
          w='auto'
        />
      </div>
    </div>
  );
};
