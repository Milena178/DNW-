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
import { useState } from 'react';
import styles from './GeneralCharacterForm.module.css';
import type {
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/db/schema/enums';

const sexOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'agender', label: 'Agender' },
];

const religionOptions = [{ value: 'none', label: 'None' }];

const raceOptions = [
  { value: 'orc-goblin', label: 'Orc-Goblin' },
  { value: 'goblin', label: 'Goblin' },
  { value: 'half-orc', label: 'Half-Orc' },
  { value: 'orc', label: 'Orc' },
  { value: 'dryad', label: 'Dryad' },
  { value: 'eulerich', label: 'Eulerich' },
  { value: 'halfling', label: 'Halfling' },
  { value: 'human', label: 'Human' },
  { value: 'tiefling', label: 'Tiefling' },
  { value: 'dragonborn', label: 'Dragonborn' },
  { value: 'dwarf', label: 'Dwarf' },
  { value: 'half-elf', label: 'Half-Elf' },
  { value: 'high elf', label: 'High Elf' },
  { value: 'wood elf', label: 'Wood Elf' },
  { value: 'dark elf', label: 'Dark Elf' },
];

const occupationOptions = [
  { value: 'none', label: 'None' },
  { value: 'blacksmith', label: 'Blacksmith' },
  { value: 'tanner', label: 'Tanner' },
  { value: 'magician', label: 'Magician' },
  { value: 'tailor', label: 'Tailor' },
  { value: 'alchemist', label: 'Alchemist' },
  { value: 'cook', label: 'Cook' },
];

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
  const [form, setForm] = useState<Partial<CharacterFormType>>({
    name: '',
    sex: undefined,
    age: 0,
    height: 0,
    maritalStatus: '',
    religion: undefined,
    race: undefined,
    occupation: undefined,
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
          label='Name'
          leftSection={<UserIcon size={18} />}
          value={form.name}
          placeholder='Character Name ...'
          onChange={e => setForm(prev => ({ ...prev, name: e.currentTarget.value }))}
          required
        />

        <Group
          grow
          wrap='wrap'
          gap='md'
        >
          <Radio.Group
            name='sex'
            label='Dein Geschlecht'
            onChange={value =>
              setForm(current => ({ ...current, sex: value as SexEnumType }))
            }
          >
            <Group>
              {sexOptions.map(option => (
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
            data={raceOptions}
            value={form.race}
            onChange={value =>
              setForm(f => ({ ...f, race: value ? (value as RaceEnumType) : undefined }))
            }
            required
            placeholder='Select race'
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
            value={form.height}
            onChange={value =>
              setForm(f => ({ ...f, height: value === '' ? 0 : Number(value) }))
            }
            min={0}
          />
          <NumberInput
            label='Age'
            leftSection={<RulerIcon size={18} />}
            value={form.age}
            onChange={value =>
              setForm(f => ({ ...f, age: value === '' ? 0 : Number(value) }))
            }
            required
            min={0}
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
            value={form.maritalStatus}
            onChange={e => setForm(f => ({ ...f, maritalStatus: e.currentTarget.value }))}
            placeholder='Single, Married, etc.'
          />
          <Select
            label='Religion'
            leftSection={<ChurchIcon size={18} />}
            data={religionOptions}
            value={form.religion}
            onChange={value =>
              setForm(f => ({ ...f, religion: value as ReligionEnumType }))
            }
            required
            placeholder='Select religion'
          />
        </Group>

        <Group
          gap='md'
          justify='space-between'
        >
          <Select
            label='Occupation'
            leftSection={<BriefcaseIcon size={18} />}
            data={occupationOptions}
            value={form.occupation}
            onChange={value =>
              setForm(f => ({ ...f, occupation: value as OccupationEnumType }))
            }
            required
            placeholder='Select occupation'
          />

          <ActionIcon
            onClick={nextFunc}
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
