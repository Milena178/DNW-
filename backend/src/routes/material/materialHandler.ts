import type { Response, Request } from 'express';
import { StatusCodes } from 'http-status-codes';
import { selectAllMaterials } from '../../db/queries/materialsQueries';

export const getAllMaterials = async (req: Request, res: Response) => {
  try {
    const data = await selectAllMaterials();
    res.json(data);
  } catch (err) {
    req.log.error('Error fetching all materials: ' + (err as Error).message);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: 'Internal Server Error', msg: (err as Error).message });
  }
};
