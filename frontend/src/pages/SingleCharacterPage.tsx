import { useParams } from 'react-router';
import { CharacterSheet } from '../components/CharacterSheet';

export const SingleCharacterPage = () => {
  let { id } = useParams();
  if (!id) return <></>;

  return <CharacterSheet id={Number(id)} />;
};
