import { useParams } from 'react-router';
import { CharacterDetailView } from '../../../components/characterDetail/CharacterDetailView';

export const CharacterDetailPage = () => {
  const { characterId } = useParams();

  return (
    <CharacterDetailView
      mode='dm'
      characterId={Number(characterId)}
    />
  );
};
