import type { UseMutationResult } from '@tanstack/react-query';
import { useCharacterCreateFormContext } from '../../../contexts/CharacterCreateContext';
import { CharacterImageDropzone } from './CharacterImageDropzone';
import {
  ActionIcon,
  Group,
  NumberInput,
  Radio,
  Select,
  TextInput,
  Text,
} from '@mantine/core';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ChurchIcon,
  GlobeIcon,
  HeartIcon,
  PencilRulerIcon,
  RulerIcon,
  UserIcon,
} from '@phosphor-icons/react';
import styles from './GeneralCharacterForm.module.css';
import {
  occupationEnumLabels,
  raceEnumLabels,
  religionEnumLabels,
  sexEnumLabels,
} from '../../../utils/enumHelper';
import { validateGeneralCharacterData } from '../../../api/characterCreation';
import type {
  MainAbilitiesCharacterRequest,
  MainAbilitiesCharacterResponse,
} from '@shared/index';

type GeneralFormProps = {
  mutation: UseMutationResult<
    MainAbilitiesCharacterResponse | null,
    Error,
    MainAbilitiesCharacterRequest | null,
    unknown
  >;
  nextFunc: () => void;
};

export const GeneralForm = ({ mutation, nextFunc }: GeneralFormProps) => {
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

      <CharacterImageDropzone />

      <TextInput
        className={styles['name-input']}
        leftSection={<UserIcon size={18} />}
        placeholder='Character Name ...'
        label='Name'
        required
        key={form.key('generalData.name')}
        {...form.getInputProps('generalData.name')}
      />

      <Group
        grow
        wrap='wrap'
        gap='md'
      >
        <Radio.Group
          name='sex'
          label='Dein Geschlecht'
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

        <Select
          label='Race'
          leftSection={<GlobeIcon size={18} />}
          data={raceEnumLabels}
          required
          placeholder='Select race'
          key={form.key('generalData.race')}
          {...form.getInputProps('generalData.race')}
        />
      </Group>

      <Group
        grow
        wrap='wrap'
        gap='md'
      >
        <NumberInput
          label='Height (cm)'
          leftSection={<PencilRulerIcon size={18} />}
          min={0}
          key={form.key('generalData.height')}
          {...form.getInputProps('generalData.height')}
        />
        <NumberInput
          label='Age'
          leftSection={<RulerIcon size={18} />}
          required
          min={0}
          key={form.key('generalData.age')}
          {...form.getInputProps('generalData.age')}
        />
      </Group>

      <Group
        grow
        wrap='wrap'
        gap='md'
      >
        <TextInput
          label='Marital Status'
          leftSection={<HeartIcon size={18} />}
          placeholder='Single, Married, etc.'
          key={form.key('generalData.maritalStatus')}
          {...form.getInputProps('generalData.maritalStatus')}
        />

        <Select
          label='Religion'
          leftSection={<ChurchIcon size={18} />}
          data={religionEnumLabels}
          placeholder='Select religion'
          required
          key={form.key('generalData.religion')}
          {...form.getInputProps('generalData.religion')}
        />
      </Group>

      <Group
        gap='md'
        justify='space-between'
      >
        <Select
          label='Occupation'
          leftSection={<BriefcaseIcon size={18} />}
          data={occupationEnumLabels}
          placeholder='Select occupation'
          required
          key={form.key('generalData.occupation')}
          {...form.getInputProps('generalData.occupation')}
        />

        <ActionIcon
          onClick={async () => {
            if (!form.isDirty()) {
              form.setFieldError(
                'generalData',
                'Bitte ändere mindestens ein Feld, bevor du fortfährst!'
              );
              return;
            }

            const result = form.validate();
            if (!result.hasErrors) {
              const isDataValid = await validateGeneralCharacterData(
                form.values.generalData
              );
              if (!isDataValid.valid) {
                form.setFieldError('generalData', isDataValid.message);
                return;
              }

              // we already validated the data, so we can ignore the type error here
              const data = await mutation.mutateAsync({
                race: form.values.generalData!.race!,
              });
              form.setValues({ ...form.values, abilitiesData: data ?? null });
              nextFunc();
            }
          }}
          size={'input-md'}
          mr={32}
        >
          <ArrowRightIcon size={32} />!
        </ActionIcon>
      </Group>
    </>
  );
};
