import { Avatar, FileButton, Group, Stack } from '@mantine/core';
import { useState, useEffect } from 'react';
import { uploadAvatar } from '../../api/user';
import { Button } from '../../components/global/button/Button';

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
    } else {
      console.error(response.message);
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
        <Avatar
          src={avatarUrl}
          name={user.name}
          size={120}
          radius='100%'
          color='gold.5'
        />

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
