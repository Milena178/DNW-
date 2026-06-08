type CampaignValidationResponse = {
  valid: boolean;
  message?: string;
};

export const validateJoinCampaignData = (
  campaignId: unknown
): CampaignValidationResponse => {
  const parsedId = Number(campaignId);

  if (!parsedId || isNaN(parsedId) || parsedId <= 0) {
    return {
      valid: false,
      message: 'Ein gültiger Kampagnen-Code (Zahl) ist erforderlich.',
    };
  }

  return { valid: true };
};

export const validateCreateCampaignData = (
  title: unknown
): CampaignValidationResponse => {
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return {
      valid: false,
      message: 'Der Titel der Kampagne ist ein Pflichtfeld.',
    };
  }
  if (title.trim().length < 3) {
    return {
      valid: false,
      message: 'Der Titel muss mindestens 3 Zeichen lang sein.',
    };
  }

  if (title.trim().length > 100) {
    return {
      valid: false,
      message: 'Der Titel darf maximal 100 Zeichen lang sein.',
    };
  }

  return { valid: true };
};
