import { Button, Group, Stepper } from '@mantine/core';
import {
  CaretDoubleUpIcon,
  CheckCircleIcon,
  HexagonIcon,
  PersonIcon,
} from '@phosphor-icons/react';
import { useState } from 'react';
import styles from './CharacterCreatePage.module.css';
import { GeneralCharacterForm } from '../../../components/characterCreate/GeneralCharacterForm';
import { AbilitiesCharacterForm } from '../../../components/characterCreate/AbilitiesCharacterForm';
import { TalentsCharacterForm } from '../../../components/characterCreate/TalentsCharacterForm';

export const CharacterCreatePage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const nextStep = () => setActiveStep(current => (current < 3 ? current + 1 : current));
  // const prevStep = () => setActiveStep(current => (current > 0 ? current - 1 : current));

  return (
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
  );
};
