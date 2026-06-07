import { Avatar, Box, FileButton, Group, LoadingOverlay, Stack } from '@mantine/core';
import { useState, useEffect } from 'react';
import { uploadAvatar } from '../../api/user';
import { Button } from '../../components/global/button/Button';
import { notifications } from '@mantine/notifications';
import { Check, X } from '@phosphor-icons/react';

interface ProfileAvatarConfigProps {
  user: any;
  refetch: () => Promise<any>;
}

export const ProfileAvatarConfig = ({ user, refetch }: ProfileAvatarConfigProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (user?.image) setAvatarUrl(user.image);
  }, [user?.image]);

  const handleAvatarUpload = async (file: File | null) => {
    if (!file) return;
    setIsUploading(true);
    const response = await uploadAvatar(file);

    if (response.success && response.image) {
      setAvatarUrl(response.image);
      await refetch();

      notifications.show({
        title: 'Bild aktualisiert',
        message: 'Dein neues Profilbild wurde erfolgreich hochgeladen.',
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
    } else {
      console.error(response.message);

      notifications.show({
        title: 'Upload fehlgeschlagen',
        message: response.message,
        color: 'error.5',
        icon: (
          <X
            size={18}
            weight='bold'
          />
        ),
      });
    }
    setIsUploading(false);
  };

  return (
    <Stack
      gap='xl'
      ta='left'
    >
      <Group
        align='center'
        gap='lg'
      >
        <Box
          pos='relative'
          w={120}
          h={120}
        >
          <LoadingOverlay
            visible={isUploading}
            zIndex={1000}
            overlayProps={{ radius: '100%', blur: 2 }}
            loaderProps={{ color: 'gold.4' }}
          />
          <Avatar
            src={avatarUrl}
            name={user.name}
            size={120}
            radius='100%'
            color='gold.5'
          />
        </Box>

        <FileButton
          onChange={handleAvatarUpload}
          accept='image/png,image/jpeg'
        >
          {props => (
            <div {...props}>
              <Button
                variant='outline'
                loading={isUploading}
              >
                Profilbild ändern
              </Button>
            </div>
          )}
        </FileButton>
      </Group>
    </Stack>
  );
};
