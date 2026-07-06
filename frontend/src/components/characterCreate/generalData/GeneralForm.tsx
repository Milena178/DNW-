import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateFormContext';
import {
  ActionIcon,
  Group,
  NumberInput,
  Radio,
  Select,
  TextInput,
  Text,
  MultiSelect,
} from '@mantine/core';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ChurchIcon,
  GlobeIcon,
  HeartIcon,
  PencilRulerIcon,
  RulerIcon,
  TranslateIcon,
  UserIcon,
} from '@phosphor-icons/react';
import styles from './GeneralCharacterForm.module.css';
import {
  languageEnumLabels,
  occupationEnumLabels,
  raceEnumLabels,
  religionEnumLabels,
  sexEnumLabels,
} from '../../../utils/enumHelper';
import { validateGeneralCharacterData } from '../../../api/characterCreation';
import { useDebouncedCallback } from '@mantine/hooks';

type GeneralFormProps = {
  nextFunc: () => void;
};

export const GeneralForm = ({ nextFunc }: GeneralFormProps) => {
  const form = useCharacterCreateFormContext();

  // form is weird and needs a debounce to correctly store the new value
  const handleAgeChange = useDebouncedCallback((value: string | number) => {
    form.setFieldValue('generalData.age', typeof value === 'number' ? value : 0);
  }, 500);

  const handleHeightChange = useDebouncedCallback((value: string | number) => {
    form.setFieldValue('generalData.height', typeof value === 'number' ? value : 0);
  }, 500);

  const handleNameChange = useDebouncedCallback((value: string) => {
    form.setFieldValue('generalData.name', value);
  }, 500);

  const handleMaritalStatusChange = useDebouncedCallback((value: string) => {
    form.setFieldValue('generalData.maritalStatus', value);
  }, 500);

  return (
    <>
      {form.errors.generalData && (
        <Text
          c='red'
          size='sm'
          mt='sm'
        >
          {form.errors.generalData}
        </Text>
      )}

      {/* <CharacterImageDropzone /> */}

      <Group
        wrap='nowrap'
        grow
        gap='xl'
      >
        <TextInput
          className={styles['name-input']}
          leftSection={<UserIcon size={18} />}
          placeholder='Charakter Name ...'
          label='Name'
          required
          key={form.key('generalData.name')}
          {...form.getInputProps('generalData.name')}
          onChange={e => handleNameChange(e.target.value)}
        />

        <Select
          className={styles['race-input']}
          label='Rasse'
          leftSection={<GlobeIcon size={18} />}
          data={raceEnumLabels}
          required
          placeholder='Select race'
          key={form.key('generalData.race')}
          {...form.getInputProps('generalData.race')}
        />
      </Group>

      <Radio.Group
        className={styles['sex-radio']}
        name='sex'
        label='Dein Geschlecht'
        required
        key={form.key('generalData.sex')}
        {...form.getInputProps('generalData.sex')}
      >
        <Group className={styles['sex-options']}>
          {sexEnumLabels.map(option => (
            <Radio
              key={`Radio-${option.value}`}
              value={option.value}
              label={option.label}
              variant='outline'
              color='navy.9'
            />
          ))}
        </Group>
      </Radio.Group>

      <Group
        wrap='nowrap'
        grow
        gap='xl'
      >
        <NumberInput
          className={styles['height-input']}
          label='Größe (cm)'
          leftSection={<PencilRulerIcon size={18} />}
          required
          min={0}
          key={form.key('generalData.height')}
          {...form.getInputProps('generalData.height')}
          onChange={handleHeightChange}
        />
        <NumberInput
          className={styles['age-input']}
          label='Alter'
          leftSection={<RulerIcon size={18} />}
          required
          defaultValue={1}
          allowNegative={false}
          allowDecimal={false}
          min={1}
          key={form.key('generalData.age')}
          {...form.getInputProps('generalData.age')}
          onChange={handleAgeChange}
        />
        <TextInput
          className={styles['marital-status-input']}
          label='Familienstand'
          leftSection={<HeartIcon size={18} />}
          placeholder='Single, Married, etc.'
          key={form.key('generalData.maritalStatus')}
          {...form.getInputProps('generalData.maritalStatus')}
          onChange={e => handleMaritalStatusChange(e.target.value)}
        />
      </Group>

      <Group
        wrap='nowrap'
        gap='xl'
      >
        <Select
          className={styles['religion-select']}
          label='Religion'
          leftSection={<ChurchIcon size={18} />}
          data={religionEnumLabels}
          placeholder='Wähle eine Religion'
          required
          key={form.key('generalData.religion')}
          {...form.getInputProps('generalData.religion')}
        />

        <Select
          className={styles['occupation-select']}
          label='Handwerk'
          leftSection={<BriefcaseIcon size={18} />}
          data={occupationEnumLabels}
          placeholder='Wähle ein Handwert'
          required
          key={form.key('generalData.occupation')}
          {...form.getInputProps('generalData.occupation')}
        />
      </Group>

      <MultiSelect
        className={styles['langauges-select']}
        label='Sprachen'
        leftSection={<TranslateIcon size={18} />}
        data={languageEnumLabels}
        required
        clearable
        placeholder='Wähle deine Sprachen'
        key={form.key('generalData.languages')}
        {...form.getInputProps('generalData.languages')}
      />

      <div className={styles['button-wrapper']}>
        <ActionIcon
          onClick={async () => {
            const result = form.validate();
            if (!result.hasErrors) {
              const dataToValidate = form.values.generalData;

              const isDataValid = await validateGeneralCharacterData(dataToValidate);
              if (!isDataValid.valid) {
                form.setFieldError('generalData', isDataValid.message);
                return;
              }

              nextFunc();
            }
          }}
          size={'input-md'}
          styles={{
            root: {
              backgroundColor: 'var(--mantine-color-gold-4)',
              color: 'var(--mantine-color-navy-9)',
            },
          }}
        >
          <ArrowRightIcon size={32} />
        </ActionIcon>
      </div>
    </>
  );
};
