import { Stepper } from '@mantine/core';
import {
  CaretDoubleUpIcon,
  CheckCircleIcon,
  HexagonIcon,
  PersonIcon,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import styles from './CharacterCreatePage.module.css';
import { GeneralCharacterForm } from '../../../components/characterCreate/generalData/GeneralCharacterForm';
import { AbilitiesCharacterForm } from '../../../components/characterCreate/abilitiesData/AbilitiesCharacterForm';
import { TalentsCharacterForm } from '../../../components/characterCreate/talentsData/TalentsCharacterForm';
import {
  CharacterCreateFormProvider,
  characterCreateFormValidation,
  getInitialCharacterCreateFormData,
  useCharacterCreateForm,
} from '../../../contexts/CharacterCreateFormContext';
import { useNavigate, useSearchParams } from 'react-router';

export const CharacterCreatePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const campaignId = Number(searchParams.get('campaignId'));

  useEffect(() => {
    if (!campaignId) navigate('/dashboard');
  }, [campaignId, navigate]);

  const [activeStep, setActiveStep] = useState(0);

  const form = useCharacterCreateForm({
    mode: 'uncontrolled',
    initialValues: getInitialCharacterCreateFormData(),
    validate: characterCreateFormValidation,
    onValuesChange: () => {
      form.clearFieldError('generalData');
    },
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
            <AbilitiesCharacterForm campaignId={campaignId} />
          </Stepper.Step>

          <Stepper.Step
            label='Talente'
            icon={<HexagonIcon size={32} />}
          >
            <TalentsCharacterForm nextFunc={nextStep} />
          </Stepper.Step>
        </Stepper>
      </section>
    </CharacterCreateFormProvider>
  );
};
