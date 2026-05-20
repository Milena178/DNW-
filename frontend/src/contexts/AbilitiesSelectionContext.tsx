import type { InitialRaceStatsSelectType } from '@shared/index';
import { useQuery } from '@tanstack/react-query';
import { createContext, useContext, type ReactNode } from 'react';
import { getInitialAbilitiesForCharacter } from '../api/characterCreation';
import { useCharacterCreateFormContext } from './CharacterCreateFormContext';

type AbilitiesSelectionContextType = {
  main: string[];
  init: InitialRaceStatsSelectType;
  rolls: number[];
};

const AbilitiesSelectionContext = createContext<AbilitiesSelectionContextType | null>(
  null
);

export const AbilitiesSelectionProvider = ({ children }: { children: ReactNode }) => {
  const form = useCharacterCreateFormContext();
  const { data, isLoading } = useQuery({
    queryKey: ['initialStats', form.values.generalData?.race],
    queryFn: async () =>
      await getInitialAbilitiesForCharacter(form.values.generalData?.race),
  });

  if (!isLoading && data == null)
    throw new Error(
      'Die initialen Werte für die Fähigkeiten konnten nicht geladen werden!'
    );

  return (
    <AbilitiesSelectionContext.Provider value={data!}>
      {children}
    </AbilitiesSelectionContext.Provider>
  );
};

export const useAbilitiesSelection = () => {
  const ctx = useContext(AbilitiesSelectionContext);
  if (ctx === null) {
    throw new Error(
      'useAbilitiesSelection muss in einem AbilitiesSelectionProvider benutzt werden!'
    );
  }

  return ctx;
};
