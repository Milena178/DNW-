import type { MainAbilitiesCharacterResponse } from '@shared/index';
import { createContext, useContext, type ReactNode } from 'react';

type AbilitiesSelectionContextType = MainAbilitiesCharacterResponse;

const AbilitiesSelectionContext = createContext<AbilitiesSelectionContextType | null>(
  null
);

type AbilitiesSelectionProviderProps = {
  children: ReactNode;
  initialValue?: AbilitiesSelectionContextType;
};

export const AbilitiesSelectionProvider = ({
  children,
  initialValue,
}: AbilitiesSelectionProviderProps) => {
  if (initialValue == null)
    throw new Error(
      'Die initialen Werte für die Fähigkeiten konnten nicht geladen werden!'
    );

  return (
    <AbilitiesSelectionContext.Provider value={initialValue}>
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
