import { buildUrl } from './helper';

export const uploadAvatar = async (
  file: File
): Promise<{ success: boolean; image?: string; message?: string }> => {
  try {
    const formData = new FormData();
    formData.append('avatar', file);

    const res = await fetch(buildUrl('/user/avatar'), {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Avatar upload failed:', data?.error || 'Unknown server error');
      return {
        success: false,
        message:
          data?.error ||
          'Das Profilbild konnte nicht hochgeladen werden, bitte versuche es erneut.',
      };
    }

    return {
      success: true,
      image: data.image,
    };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      message:
        'Das Profilbild konnte nicht hochgeladen werden, bitte versuche es erneut.',
    };
  }
};
