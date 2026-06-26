import {
  GenderFemaleIcon,
  GenderIntersexIcon,
  GenderMaleIcon,
  GenderNonbinaryIcon,
} from '@phosphor-icons/react';
import type { SexEnumType } from '@shared/index';

type GeneralGenderIconProps = {
  gender: SexEnumType;
};

export const GeneralGenderIcon = ({ gender }: GeneralGenderIconProps) => {
  switch (gender) {
    case 'male':
      return (
        <GenderMaleIcon
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />
      );
    case 'female':
      return (
        <GenderFemaleIcon
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />
      );
    case 'agender':
      return (
        <GenderIntersexIcon
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />
      );
    case 'divers':
    case 'non-binary':
      return (
        <GenderNonbinaryIcon
          size={32}
          weight='duotone'
          color='var(--mantine-color-gold-6)'
        />
      );
  }
};
