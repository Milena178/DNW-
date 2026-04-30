import { useParams } from 'react-router';
import { CharacterDetailView } from '../components/characterDetail/CharacterDetailView';

export const CharacterSingleView = () => {
  const { id } = useParams();

  return <CharacterDetailView id={id} />;
};
