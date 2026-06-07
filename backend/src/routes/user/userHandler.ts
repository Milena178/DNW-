import { Request, Response } from 'express';
import { supabase } from '../../supabaseClient';
import { db } from '../../db';
import { user } from '../../../../shared/src/db/schema/auth';
import { eq } from 'drizzle-orm';
import { StatusCodes } from 'http-status-codes';

export const uploadAvatar = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    const userId = req.user?.id;

    if (!file || !userId) {
      req.log.error('Avatar upload failed: Missing file or user ID');
      res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: 'Kein File oder User gefunden.' });
      return;
    }

    const { data: existingFiles } = await supabase.storage
      .from('avatars')
      .list('', { search: userId });

    // altes Bild löschen
    if (existingFiles && existingFiles.length > 0) {
      const filesToRemove = existingFiles.map(x => x.name);
      await supabase.storage.from('avatars').remove(filesToRemove);
    }

    const mimeToExt: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
    };

    const fileExt = mimeToExt[file.mimetype];

    if (!fileExt) {
      req.log.error('Avatar upload failed: Invalid mime type (' + file.mimetype + ')');
      res.status(StatusCodes.BAD_REQUEST).json({ error: 'Nur JPG und PNG Dateien.' });
      return;
    }

    const fileName = `${userId}-${Date.now()}.${fileExt}`;

    // 1. Bild in Supabase hochladen
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
      });

    if (uploadError) {
      req.log.error('Error uploading new avatar: ' + uploadError.message);
      res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ error: 'Internal Server Error' });
      return;
    }

    // 2. Öffentliche URL holen
    const { data } = supabase.storage.from('avatars').getPublicUrl(fileName);
    const publicUrl = data.publicUrl;

    // 3. URL in der Datenbank speichern
    await db.update(user).set({ image: publicUrl }).where(eq(user.id, userId));

    return res.json({ image: publicUrl });
  } catch (err) {
    req.log.error('Unexpected error during avatar upload: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};
