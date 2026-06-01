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

type GeneralFormProps = {
  nextFunc: () => void;
};

export const GeneralForm = ({ nextFunc }: GeneralFormProps) => {
  const form = useCharacterCreateFormContext();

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
        wrap='wrap'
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
        label='Dein Gednder'
        key={form.key('generalData.sex')}
        required
        {...form.getInputProps('generalData.sex')}
      >
        <Group>
          {sexEnumLabels.map(option => (
            <Radio
              key={`Radio-${option.value}`}
              value={option.value}
              label={option.label}
            />
          ))}
        </Group>
      </Radio.Group>

      <Group
        wrap='wrap'
        gap='xl'
      >
        <NumberInput
          className={styles['height-input']}
          label='Größe (cm)'
          leftSection={<PencilRulerIcon size={18} />}
          min={0}
          key={form.key('generalData.height')}
          {...form.getInputProps('generalData.height')}
        />
        <NumberInput
          className={styles['age-input']}
          label='Alter'
          leftSection={<RulerIcon size={18} />}
          required
          min={0}
          key={form.key('generalData.age')}
          {...form.getInputProps('generalData.age')}
        />
        <TextInput
          className={styles['marital-status-input']}
          label='Familienstand'
          leftSection={<HeartIcon size={18} />}
          placeholder='Single, Married, etc.'
          key={form.key('generalData.maritalStatus')}
          {...form.getInputProps('generalData.maritalStatus')}
        />
      </Group>

      <Group
        wrap='wrap'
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
        clearable
        placeholder='Wähle deine Sprachen'
        key={form.key('generalData.languages')}
        {...form.getInputProps('generalData.languages')}
      />

      <div className={styles['button-wrapper']}>
        <ActionIcon
          onClick={async () => {
            // form.clearFieldError('generalData');
            // if (!form.isDirty()) {
            //   form.setFieldError(
            //     'generalData',
            //     'Bitte ändere mindestens ein Feld, bevor du fortfährst!'
            //   );
            //   return;
            // }

            // const result = form.validate();
            // if (!result.hasErrors) {
            //   const isDataValid = await validateGeneralCharacterData(
            //     form.values.generalData
            //   );
            //   if (!isDataValid.valid) {
            //     form.setFieldError('generalData', isDataValid.message);
            //     return;
            //   }

            //   nextFunc();
            // }
            nextFunc();
          }}
          size={'input-md'}
          mr={32}
        >
          <ArrowRightIcon size={32} />
        </ActionIcon>
      </div>
    </>
  );
};
