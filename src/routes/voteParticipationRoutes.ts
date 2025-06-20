import { Router } from 'express';
import voteParticipationController from '../controllers/voteParticipationController';
import { authenticate } from '../../middlewares/auth';

const router = Router();

/**
 * POST /voteParticipation
 * @summary Submit a vote for a participation
 * @tags VoteParticipation
 * @param {VoteParticipationAttributes} request.body.required - Vote participation data
 * @return {VoteParticipationAttributes} 201 - Vote participation successfully created
 * @return {object} 400 - Invalid input data
 */
router.post('/voteParticipation', authenticate, voteParticipationController.createVote);

/**
 * GET /getvoteParticipation
 * @summary Retrieve all participation votes
 * @tags VoteParticipation
 * @return {Array<VoteParticipationAttributes>} 200 - List of participation votes
 */
router.get('/getvoteParticipation', voteParticipationController.findAll);

export default router;
