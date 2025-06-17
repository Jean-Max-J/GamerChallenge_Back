import { Router } from 'express';
import { voteChallenge, getAllVotesChallenge } from '../controllers/voteChallengeController';
import { sanitizer } from '../utils/sanitizer';

const router = Router();

/**
 * POST /voteChallenge
 * @summary Submit a vote for a challenge
 * @tags VoteChallenge
 * @param {VoteChallengeAttributes} request.body.required - Vote data
 * @return {VoteChallengeAttributes} 201 - Vote successfully created
 * @return {object} 400 - Invalid input data
 */
router.post('/voteChallenge', sanitizer, voteChallenge);

/**
 * GET /getvoteChallenge
 * @summary Retrieve all challenge votes
 * @tags VoteChallenge
 * @return {Array<VoteChallengeAttributes>} 200 - List of votes
 */
router.get('/getvoteChallenge', getAllVotesChallenge);

export default router;
