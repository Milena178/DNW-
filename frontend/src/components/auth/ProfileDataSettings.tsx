import {
  Group,
  Stack,
  Text,
  ThemeIcon,
  TextInput,
  PasswordInput,
  ActionIcon,
} from '@mantine/core';
import { useState } from 'react';
import { authClient } from '../../api/authClient';
import { Button } from '../../components/global/button/Button';
import { notifications } from '@mantine/notifications';
import {
  Calendar,
  Check,
  Envelope,
  LockKey,
  PencilSimple,
  User,
  X,
} from '@phosphor-icons/react';

interface ProfileDataSettingsProps {
  user: any;
  refetch: () => Promise<any>;
}

export const ProfileDataSettings = ({ user, refetch }: ProfileDataSettingsProps) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [isSavingName, setIsSavingName] = useState(false);

  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleSaveName = async () => {
    setIsSavingName(true);
    const { error } = await authClient.updateUser({ name: nameInput });
    if (!error) {
      await refetch();
      setIsEditingName(false);

      notifications.show({
        title: 'Gespeichert',
        message: 'Dein Benutzername wurde erfolgreich geändert.',
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
    } else {
      notifications.show({
        title: 'Fehler',
        message: 'Der Benutzername konnte nicht geändert werden.',
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
    }
    setIsSavingName(false);
  };

  const handleSavePassword = async () => {
    setIsSavingPassword(true);
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    });
    if (!error) {
      setIsEditingPassword(false);
      setCurrentPassword('');
      setNewPassword('');

      notifications.show({
        title: 'Passwort geändert',
        message: 'Dein neues Passwort ist ab sofort aktiv.',
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
    } else {
      notifications.show({
        title: 'Fehler beim Speichern',
        message: error.message,
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
    }
    setIsSavingPassword(false);
  };

  return (
    <Stack
      gap='xl'
      ta='left'
    >
      <Group
        wrap='nowrap'
        gap='lg'
        align='flex-start'
      >
        <ThemeIcon
          size='xl'
          variant='light'
          color='gold.4'
          radius='xs'
          mt={4}
        >
          <User size={24} />
        </ThemeIcon>
        <div style={{ flex: 1 }}>
          <Text
            size='xs'
            fw={600}
            c='gold.7'
            tt='uppercase'
          >
            Benutzername
          </Text>

          {isEditingName ? (
            <Group mt='xs'>
              <TextInput
                className='textInput'
                value={nameInput}
                onChange={e => setNameInput(e.currentTarget.value)}
                disabled={isSavingName}
                style={{ flex: 1 }}
              />
              <ActionIcon
                color='green'
                variant='light'
                size='lg'
                onClick={handleSaveName}
                loading={isSavingName}
              >
                <Check
                  size={20}
                  weight='bold'
                />
              </ActionIcon>
              <ActionIcon
                color='red'
                variant='light'
                size='lg'
                onClick={() => setIsEditingName(false)}
                disabled={isSavingName}
              >
                <X
                  size={20}
                  weight='bold'
                />
              </ActionIcon>
            </Group>
          ) : (
            <Group justify='space-between'>
              <Text
                size='xl'
                fw={500}
                c='gold.4'
              >
                {user.name}
              </Text>
              <ActionIcon
                variant='subtle'
                color='gold.6'
                onClick={() => setIsEditingName(true)}
              >
                <PencilSimple size={20} />
              </ActionIcon>
            </Group>
          )}
        </div>
      </Group>

      {/* Kann man momentan noch nicht ändern brauchen Verification Mail*/}
      <Group
        wrap='nowrap'
        gap='lg'
      >
        <ThemeIcon
          size='xl'
          variant='light'
          color='gold.4'
          radius='xs'
        >
          <Envelope size={24} />
        </ThemeIcon>
        <div>
          <Text
            size='xs'
            fw={600}
            c='gold.7'
            tt='uppercase'
          >
            E-Mail Adresse
          </Text>
          <Text
            size='xl'
            c='gold.4'
          >
            {user.email}
          </Text>
        </div>
      </Group>

      <Group
        wrap='nowrap'
        gap='lg'
        align='flex-start'
      >
        <ThemeIcon
          size='xl'
          variant='light'
          color='gold.4'
          radius='xs'
          mt={4}
        >
          <LockKey size={24} />
        </ThemeIcon>
        <div style={{ flex: 1 }}>
          <Text
            size='xs'
            fw={600}
            c='gold.7'
            tt='uppercase'
          >
            Passwort
          </Text>

          {isEditingPassword ? (
            <Stack
              mt='xs'
              gap='sm'
            >
              <PasswordInput
                className='textInput'
                placeholder='Aktuelles Passwort'
                value={currentPassword}
                onChange={e => setCurrentPassword(e.currentTarget.value)}
              />
              <PasswordInput
                className='textInput'
                placeholder='Neues Passwort'
                value={newPassword}
                onChange={e => setNewPassword(e.currentTarget.value)}
              />
              <Group mt='sm'>
                <Button
                  variant='filled'
                  onClick={handleSavePassword}
                  loading={isSavingPassword}
                >
                  Speichern
                </Button>
                <Button
                  variant='outline'
                  onClick={() => setIsEditingPassword(false)}
                  disabled={isSavingPassword}
                >
                  Abbrechen
                </Button>
              </Group>
            </Stack>
          ) : (
            <Group justify='space-between'>
              <Text
                size='xl'
                c='gold.4'
              >
                ********
              </Text>
              <ActionIcon
                variant='subtle'
                color='gold.6'
                onClick={() => setIsEditingPassword(true)}
              >
                <PencilSimple size={20} />
              </ActionIcon>
            </Group>
          )}
        </div>
      </Group>

      <Group
        wrap='nowrap'
        gap='lg'
      >
        <ThemeIcon
          size='xl'
          variant='light'
          color='gold.4'
          radius='xs'
        >
          <Calendar size={24} />
        </ThemeIcon>
        <div>
          <Text
            size='xs'
            fw={600}
            c='gold.7'
            tt='uppercase'
          >
            Mitglied seit
          </Text>
          <Text
            size='xl'
            c='gold.4'
          >
            {new Date(user.createdAt).toLocaleDateString('de-DE', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })}
          </Text>
        </div>
      </Group>
    </Stack>
  );
};
