import { Stepper } from '@mantine/core';
import {
  CaretDoubleUpIcon,
  CheckCircleIcon,
  HexagonIcon,
  PersonIcon,
} from '@phosphor-icons/react';
import { useState } from 'react';
import styles from './CharacterCreatePage.module.css';
import { GeneralCharacterForm } from '../../../components/characterCreate/generalData/GeneralCharacterForm';
import { AbilitiesCharacterForm } from '../../../components/characterCreate/abilitiesData/AbilitiesCharacterForm';
import { TalentsCharacterForm } from '../../../components/characterCreate/TalentsCharacterForm';
import {
  CharacterCreateFormProvider,
  getInitialCharacterCreateFormData,
  useCharacterCreateForm,
} from '../../../contexts/CharacterCreateContext';

export const CharacterCreatePage = () => {
  const [activeStep, setActiveStep] = useState(0);

  const form = useCharacterCreateForm({
    mode: 'uncontrolled',
    initialValues: getInitialCharacterCreateFormData(),
    // validate: {
    //   name: value => (!value || value.length === 0 ? 'Bitte gib einen Namen ein!' : null),
    //   sex: value => (!isSexEnum(value) ? 'Wähle ein Geschlecht aus!' : null),
    //   age: value => {
    //     if (typeof value !== 'number') return 'Wähle ein Alter aus!';

    //     return value <= 0 ? 'Dein Alter muss größer als 0 sein' : null;
    //   },
    //   height: value => {
    //     if (typeof value !== 'number') return 'Wähle eine Größe aus!';

    //     return value <= 0 ? 'Deine Größe muss größer als 0 sein' : null;
    //   },
    //   religion: value => (!isReligionEnum(value) ? 'Wähle eine Religion aus!' : null),
    //   race: value => (!isRaceEnum(value) ? 'Wähle eine Rasse aus!' : null),
    //   occupation: value => (!isOccupationEnum(value) ? 'Wähle ein Handwerk aus!' : null),
    // },
  });

  const nextStep = () => setActiveStep(current => (current < 3 ? current + 1 : current));
  // const prevStep = () => setActiveStep(current => (current > 0 ? current - 1 : current));

  return (
    <CharacterCreateFormProvider form={form}>
      <section className={styles['form-wrapper']}>
        <Stepper
          active={activeStep}
          onStepClick={setActiveStep}
          allowNextStepsSelect={false}
          completedIcon={<CheckCircleIcon size={32} />}
          size='xl'
        >
          <Stepper.Step
            label='Allgemein'
            icon={<PersonIcon size={32} />}
          >
            <GeneralCharacterForm nextFunc={nextStep} />
          </Stepper.Step>

          <Stepper.Step
            label='Fähigkeiten'
            icon={<CaretDoubleUpIcon size={32} />}
          >
            <AbilitiesCharacterForm />
          </Stepper.Step>

          <Stepper.Step
            label='Talente'
            icon={<HexagonIcon size={32} />}
          >
            <TalentsCharacterForm />
          </Stepper.Step>
        </Stepper>
      </section>
    </CharacterCreateFormProvider>
  );
};
