import { useNavigate } from 'react-router';
import ExamplePicture from '../assets/Startpage-picture.png';
import classes from './StartPage.module.css';

export const StartPage = () => {
  const navigate = useNavigate();
  return (
    <div className={classes.container}>
      <div className={classes.group}>
        <div className={classes.textSection}>
          <h2 className={classes.title}>Bereit für das Abenteuer?</h2>

          <p className={classes.text}>
            <span className={classes.highlight}>Alle Kampagnen</span>, Welten und
            Spielerinfos sind sicher verwahrt und sofort einsatzbereit. Verschwende keine
            Zeit mit Suchen und starte direkt dort wo ihr aufgehört habt oder lege mit
            wenigen Klicks eine völlig
            <span className={classes.highlight}> neue Kampagne </span> an. Behalte die
            volle Kontrolle über jedes Detail deiner Geschichte.
          </p>

          <button
            className={classes.button}
            onClick={() => navigate('/campaigns')}
          >
            {' '}
            Deine Kampagnen{' '}
          </button>
        </div>

        <img
          src={ExamplePicture}
          className={classes.image}
          alt=''
        />
      </div>
    </div>
  );
};
