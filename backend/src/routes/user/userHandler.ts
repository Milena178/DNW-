import { Request, Response } from 'express';
import { supabase } from '../../supabaseClient';
import { db } from '../../db';
import { user } from '../../../../shared/src/db/schema/auth';
import { eq } from 'drizzle-orm';

export const uploadAvatar = async (req: Request, res: Response) => {
  const file = req.file;
  const userId = req.user?.id;

  if (!file || !userId) {
    return res.status(400).json({ error: 'Kein File oder User' });
  }

  const fileExt = file.originalname.split('.').pop();
  const fileName = `${userId}.${fileExt}`; // z.B. "user123.png"

  // 1. Bild in Supabase Storage hochladen
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: true, // überschreibt falls schon vorhanden
    });

  if (uploadError) {
    return res.status(500).json({ error: uploadError.message });
  }

  // 2. Öffentliche URL holen
  const { data } = supabase.storage.from('avatars').getPublicUrl(fileName);
  const publicUrl = data.publicUrl;

  // 3. URL in der Datenbank speichern
  await db.update(user).set({ image: publicUrl }).where(eq(user.id, userId));

  return res.json({ image: publicUrl });
};
