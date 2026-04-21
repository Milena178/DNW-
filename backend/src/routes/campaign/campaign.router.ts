import { Router } from 'express';
import { getAllCampaigns, getCampaignById } from './campaign.handler';

export const campaignRouter = Router();

campaignRouter.get('/all', getAllCampaigns);
campaignRouter.get('/:id', getCampaignById);
