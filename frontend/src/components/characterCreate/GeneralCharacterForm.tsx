import {
  Card,
  TextInput,
  NumberInput,
  Select,
  Stack,
  Group,
  Title,
  Divider,
  Box,
  rem,
  Paper,
  Center,
  Radio,
  ActionIcon,
} from '@mantine/core';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ChurchIcon,
  GlobeIcon,
  HeartIcon,
  ImageSquareIcon,
  PencilRulerIcon,
  RulerIcon,
  UserIcon,
} from '@phosphor-icons/react';
import styles from './GeneralCharacterForm.module.css';
import type {
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/db/schema/enums';
import { useForm } from '@mantine/form';
import {
  isOccupationEnum,
  isRaceEnum,
  isReligionEnum,
  isSexEnum,
  occupationEnumLabels,
  raceEnumLabels,
  religionEnumLabels,
  sexEnumLabels,
} from '../../utils/enumHelper';

type GeneralCharacterFormProps = {
  nextFunc: () => void;
};

type CharacterFormType = {
  name: string;
  sex: SexEnumType;
  age: number;
  height: number;
  maritalStatus?: string;
  religion: ReligionEnumType;
  race: RaceEnumType;
  occupation: OccupationEnumType;
};

export const GeneralCharacterForm = ({ nextFunc }: GeneralCharacterFormProps) => {
  const form = useForm<Partial<CharacterFormType>>({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      sex: undefined,
      age: 0,
      height: 0,
      maritalStatus: '',
      religion: undefined,
      race: undefined,
      occupation: undefined,
    },
    validate: {
      name: value => (!value || value.length === 0 ? 'Bitte gib einen Namen ein!' : null),
      sex: value => (!isSexEnum(value) ? 'Wähle ein Geschlecht aus!' : null),
      age: value => {
        if (typeof value !== 'number') return 'Wähle ein Alter aus!';

        return value <= 0 ? 'Dein Alter muss größer als 0 sein' : null;
      },
      height: value => {
        if (typeof value !== 'number') return 'Wähle eine Größe aus!';

        return value <= 0 ? 'Deine Größe muss größer als 0 sein' : null;
      },
      religion: value => (!isReligionEnum(value) ? 'Wähle eine Religion aus!' : null),
      race: value => (!isRaceEnum(value) ? 'Wähle eine Rasse aus!' : null),
      occupation: value => (!isOccupationEnum(value) ? 'Wähle ein Handwerk aus!' : null),
    },
  });

  // Placeholder Dropzone component
  const CharacterImageDropzone = () => (
    <Paper
      withBorder
      p='md'
      radius='md'
      style={{ minHeight: rem(160), cursor: 'pointer', background: '#f8fafc' }}
    >
      <Center style={{ height: '100%' }}>
        <Stack
          align='center'
          gap='xs'
        >
          <ImageSquareIcon
            size={48}
            color='#adb5bd'
          />
          <Title
            order={5}
            c='dimmed'
          >
            Character Image
          </Title>
          <Box
            c='dimmed'
            style={{ fontSize: rem(13) }}
          >
            Drop or click to upload
          </Box>
        </Stack>
      </Center>
    </Paper>
  );

  return (
    <Card
      withBorder
      shadow='sm'
      radius='md'
      p='xl'
      className={styles['form-card']}
    >
      <Stack gap='lg'>
        <Title
          order={3}
          className={styles['form-title']}
        >
          General Character Info
        </Title>
        <Divider my='xs' />

        <CharacterImageDropzone />

        <TextInput
          className={styles['name-input']}
          leftSection={<UserIcon size={18} />}
          placeholder='Character Name ...'
          label='Name'
          required
          key={form.key('name')}
          {...form.getInputProps('name')}
        />

        <Group
          grow
          wrap='wrap'
          gap='md'
        >
          <Radio.Group
            name='sex'
            label='Dein Geschlecht'
            key={form.key('sex')}
            required
            {...form.getInputProps('sex')}
          >
            <Group>
              {sexEnumLabels.map(option => (
                <Radio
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
            key={form.key('race')}
            {...form.getInputProps('race')}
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
            key={form.key('height')}
            {...form.getInputProps('height')}
          />
          <NumberInput
            label='Age'
            leftSection={<RulerIcon size={18} />}
            required
            min={0}
            key={form.key('age')}
            {...form.getInputProps('age')}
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
            key={form.key('maritalStatus')}
            {...form.getInputProps('maritalStatus')}
          />
          <Select
            label='Religion'
            leftSection={<ChurchIcon size={18} />}
            data={religionEnumLabels}
            placeholder='Select religion'
            required
            key={form.key('religion')}
            {...form.getInputProps('religion')}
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
            key={form.key('occupation')}
            {...form.getInputProps('occupation')}
          />

          <ActionIcon
            onClick={() => {
              const result = form.validate();
              if (!result.hasErrors) {
                console.log(form.values);
                // nextFunc();
              }
            }}
            size={'input-md'}
            mr={32}
          >
            <ArrowRightIcon size={32} />
          </ActionIcon>
        </Group>
      </Stack>
    </Card>
  );
};
