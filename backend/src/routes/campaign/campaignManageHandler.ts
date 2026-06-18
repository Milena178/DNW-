import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import {
  getUserCampaignMembership,
  selectCampaignById,
} from '../../db/queries/campaignQueries';
import { supabase } from '../../supabaseClient';
import { validateCreateCampaignData } from '../../services/campaignService';
import {
  deleteCampaignById,
  insertCampaignWithDM,
  updateCampaignArchiveStatus,
  updateCampaignDetails,
} from '../../db/queries/campaignManageQueries';

export const deleteCampaign = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });
      return;
    }

    //Bild auch löschen
    const campaign = await selectCampaignById(id);
    if (campaign?.image) {
      const oldFileName = campaign.image.split('/').pop();
      if (oldFileName)
        await supabase.storage.from('campaign-images').remove([oldFileName]);
    }

    const data = await deleteCampaignById(id);

    if (!data) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Campaign not found' });
      return;
    }

    res.json(data);
  } catch (err) {
    req.log.error('Error deleting campaign: ' + (err as Error).message);
    res.status(500).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};

export const createCampaign = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
      return;
    }

    const { title, description } = req.body as { title: unknown; description: unknown };

    const validation = validateCreateCampaignData(title);

    if (!validation.valid) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Invalid Request Body' });
      return;
    }

    let imageUrl: string | undefined;

    if (req.file) {
      const mimeToExt: Record<string, string> = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
      };

      const fileExt = mimeToExt[req.file.mimetype];

      if (!fileExt) {
        req.log.error(
          'Campaign image upload failed: Invalid type (' + req.file.mimetype + ')'
        );
        res.status(StatusCodes.BAD_REQUEST).json({ error: 'Nur JPG und PNG Dateien.' });
        return;
      }
      const fileName = `camp_${user.id}_${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('campaign-images')
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (uploadError) {
        req.log.error(
          'Error uploading campaign image to Supabase: ' + uploadError.message
        );
        res
          .status(StatusCodes.INTERNAL_SERVER_ERROR)
          .json({ error: 'Fehler beim Hochladen des Bildes.' });
        return;
      }

      const { data } = supabase.storage.from('campaign-images').getPublicUrl(fileName);
      imageUrl = data.publicUrl;
    }

    const data = {
      title: title as string,
      description: typeof description === 'string' ? description : undefined,
      image: imageUrl,
    };

    const createdCampaign = await insertCampaignWithDM(data, user.id);

    res.status(StatusCodes.CREATED).json(createdCampaign);
  } catch (err) {
    req.log.error('Error creating campaign: ' + (err as Error).message);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Internal server Error',
      msg: (err as Error).message,
    });
  }
};

export const updateCampaign = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    const id = Number(req.params.id);

    if (!user)
      return res.status(StatusCodes.UNAUTHORIZED).json({ error: 'not authenticated' });
    if (!id) return res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });

    const membership = await getUserCampaignMembership(id, user.id);
    if (!membership || membership.role !== 'dm') {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: 'Forbidden', msg: 'Nur der DM kann die Kampagne bearbeiten.' });
    }

    const { title, description, removeImage } = req.body as {
      title: string;
      description?: string;
      removeImage?: string;
    };
    const currentCampaign = await selectCampaignById(id);

    if (!currentCampaign)
      return res.status(StatusCodes.NOT_FOUND).json({ error: 'Campaign not found' });

    let newImageUrl: string | null | undefined = undefined;

    // Ein neues Bild hochgeladen oder Bild soll gelöscht werden
    if (req.file || removeImage === 'true') {
      if (currentCampaign.image) {
        const oldFileName = currentCampaign.image.split('/').pop();
        if (oldFileName) {
          await supabase.storage.from('campaign-images').remove([oldFileName]);
        }
      }

      if (req.file) {
        const mimeToExt: Record<string, string> = {
          'image/jpeg': 'jpg',
          'image/png': 'png',
        };
        const fileExt = mimeToExt[req.file.mimetype];

        if (!fileExt)
          return res
            .status(StatusCodes.BAD_REQUEST)
            .json({ error: 'Nur JPG und PNG Dateien erlaubt.' });

        const fileName = `camp_${user.id}_${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('campaign-images')
          .upload(fileName, req.file.buffer, { contentType: req.file.mimetype });

        if (uploadError)
          return res
            .status(StatusCodes.INTERNAL_SERVER_ERROR)
            .json({ error: 'Fehler beim Upload.' });

        const { data } = supabase.storage.from('campaign-images').getPublicUrl(fileName);
        newImageUrl = data.publicUrl;
      } else if (removeImage === 'true') {
        newImageUrl = null;
      }
    }

    const updatedCampaign = await updateCampaignDetails(id, {
      title: title || currentCampaign.title,
      description: description ?? currentCampaign.description,
      ...(newImageUrl !== undefined && { image: newImageUrl }),
    });

    res.json({ success: true, data: updatedCampaign });
  } catch (err) {
    req.log.error('Error updating campaign: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal server Error' });
  }
};

export const patchCampaignArchiveStatus = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'invalid id' });
      return;
    }
    const { isArchived } = req.body as { isArchived: boolean };
    const data = await updateCampaignArchiveStatus(id, isArchived);
    if (!data) {
      res.status(StatusCodes.NOT_FOUND).json({ error: 'Campaign not found' });
      return;
    }
    res.json(data);
  } catch (err) {
    req.log.error('Error updating archive status: ' + (err as Error).message);
    res.status(500).json({ error: 'Internal server Error', msg: (err as Error).message });
  }
};
