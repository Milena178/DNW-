import {
  campaignWithRoleSchema,
  type CampaignSelectType,
  type CreateCampaignPayload,
  type CreateCampaignResult,
  type UpdateCampaignPayload,
} from '@shared/db/schema/campaigns';
import { buildUrl } from './helper';

export const fetchAllCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const response = await fetch(buildUrl('/campaign/all'), {
      credentials: 'include',
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType[];
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const fetchCamapignById = async (
  id: string | undefined
): Promise<CampaignSelectType | null> => {
  if (id == null) return null;

  try {
    const response = await fetch(buildUrl(`/campaign/${id}`), {
      credentials: 'include',
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.safeParse(data);
    if (!parsedData.success) {
      console.error(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const fetchArchivedCampaigns = async (): Promise<CampaignSelectType[] | null> => {
  try {
    const response = await fetch(buildUrl('/campaign/archive'), {
      credentials: 'include',
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.array().safeParse(data);
    if (!parsedData.success) {
      console.log(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType[];
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const patchArchiveStatus = async (
  id: number,
  isArchived: boolean
): Promise<CampaignSelectType | null> => {
  try {
    const response = await fetch(buildUrl(`/campaign/${id}/archive`), {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isArchived }),
    });
    const data = await response.json();

    const parsedData = campaignWithRoleSchema.safeParse(data);
    if (!parsedData.success) {
      console.error(parsedData.error);
      throw new Error('Invalid Response: ' + parsedData.error);
    }

    return parsedData.data as CampaignSelectType;
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const deleteCampaign = async (id: number) => {
  const res = await fetch(buildUrl(`/campaign/${id}`), {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
};

export const createCampaign = async (
  payload: CreateCampaignPayload & { image?: File }
): Promise<CreateCampaignResult> => {
  try {
    const formData = new FormData();
    formData.append('title', payload.title);
    if (payload.description) formData.append('description', payload.description);
    if (payload.image) formData.append('image', payload.image);

    const response = await fetch(buildUrl('/campaign'), {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data?.msg ?? 'Die Kampagne konnte nicht erstellt werden.',
      };
    }

    return { success: true, data };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      message: 'Die Kampagne konnte nicht erstellt werden, bitte versuche es erneut.',
    };
  }
};

export const joinCampaignByCode = async (campaignId: string) => {
  const response = await fetch(buildUrl('/campaign/join'), {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ campaignId }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.msg || data.error || 'Beitritt fehlgeschlagen');
  }

  return data;
};

export const leaveCampaign = async (id: number) => {
  const response = await fetch(buildUrl(`/campaign/${id}/leave`), {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.error || 'Konnte die Kampagne nicht verlassen');
  }

  return response.json();
};

export const fetchPlayersByCampaignId = async (id: number) => {
  const response = await fetch(buildUrl(`/campaign/${id}/players`), {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Fehler beim Laden der Spieler');
  }

  return response.json();
};

export const kickPlayerFromCampaign = async (campaignId: number, playerId: string) => {
  const response = await fetch(buildUrl(`/campaign/${campaignId}/players/${playerId}`), {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.msg || data?.error || 'Fehler beim Entfernen des Spielers');
  }

  return response.json();
};

export const updateCampaign = async ({
  id,
  payload,
}: {
  id: number;
  payload: UpdateCampaignPayload;
}): Promise<CreateCampaignResult> => {
  try {
    const formData = new FormData();
    formData.append('title', payload.title);

    if (payload.description) {
      formData.append('description', payload.description);
    }

    if (payload.image) {
      formData.append('image', payload.image);
    } else if (payload.image === null) {
      formData.append('removeImage', 'true');
    }

    const response = await fetch(buildUrl(`/campaign/${id}`), {
      method: 'PATCH',
      credentials: 'include',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data?.msg ?? data?.error ?? 'Fehler beim Speichern der Kampagne.',
      };
    }

    return { success: true, data };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      message: 'Es ist ein unerwarteter Fehler beim Speichern aufgetreten.',
    };
  }
};
