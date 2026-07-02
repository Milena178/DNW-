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
          completedIcon={
            <CheckCircleIcon
              size={32}
              weight='fill'
              color='var(--mantine-color-navy-9)'
            />
          }
          size='xl'
        >
          <Stepper.Step
            label={
              <span
                style={{
                  fontWeight: activeStep === 0 ? 'bold' : 'normal',
                  color: activeStep === 0 ? 'var(--mantine-color-gold-2)' : 'inherit',
                }}
              >
                Allgemein
              </span>
            }
            icon={
              <PersonIcon
                size={32}
                weight={activeStep === 0 ? 'fill' : 'regular'}
                color={
                  activeStep === 0
                    ? 'var(--mantine-color-gold-2)'
                    : 'var(--mantine-color-gold-4)'
                }
              />
            }
          >
            <GeneralCharacterForm nextFunc={nextStep} />
          </Stepper.Step>

          <Stepper.Step
            label={
              <span
                style={{
                  fontWeight: activeStep === 1 ? 'bold' : 'normal',
                  color: activeStep === 1 ? 'var(--mantine-color-gold-2)' : 'inherit',
                }}
              >
                Fähigkeiten
              </span>
            }
            icon={
              <CaretDoubleUpIcon
                size={32}
                weight={activeStep === 1 ? 'fill' : 'regular'}
                color={
                  activeStep === 1
                    ? 'var(--mantine-color-gold-2)'
                    : 'var(--mantine-color-gold-4)'
                }
              />
            }
          >
            <AbilitiesCharacterForm campaignId={campaignId} />
          </Stepper.Step>

          <Stepper.Step
            label={
              <span
                style={{
                  fontWeight: activeStep === 2 ? 'bold' : 'normal',
                  color: activeStep === 2 ? 'var(--mantine-color-gold-2)' : 'inherit',
                }}
              >
                Talente
              </span>
            }
            icon={
              <HexagonIcon
                size={32}
                weight={activeStep === 2 ? 'fill' : 'regular'}
                color={
                  activeStep === 2
                    ? 'var(--mantine-color-gold-2)'
                    : 'var(--mantine-color-gold-4)'
                }
              />
            }
          >
            <TalentsCharacterForm nextFunc={nextStep} />
          </Stepper.Step>
        </Stepper>
      </section>
    </CharacterCreateFormProvider>
  );
};
