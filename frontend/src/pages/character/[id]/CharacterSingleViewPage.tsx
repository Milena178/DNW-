import { useParams } from 'react-router';
import { CharacterDetailView } from '../../../components/characterDetail/CharacterDetailView';

export const CharacterSingleViewPage = () => {
  const { id } = useParams();

  return <CharacterDetailView campaignId={id} />;
};
