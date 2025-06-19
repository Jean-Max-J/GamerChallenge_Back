import { Router } from 'express';
import { voteChallenge, getAllVotesChallenge, } from '../controllers/voteChallengeController';
import {getChallengeById} from '../controllers/challengeController'
import { sanitizer } from '../utils/sanitizer';

const router = Router();
const { authenticate } = require('../middlewares/auth');

router.get('/:challengeId', getChallengeById);
// ...existing code...

/**
 * POST /voteChallenge
 * @summary Submit a vote for a challenge
 * @tags VoteChallenge
 * @param {VoteChallengeAttributes} request.body.required - Vote data
 * @return {VoteChallengeAttributes} 201 - Vote successfully created
 * @return {object} 400 - Invalid input data
 */
router.post('/voteChallenge',authenticate, sanitizer, voteChallenge);

/**
 * GET /getvoteChallenge
 * @summary Retrieve all challenge votes
 * @tags VoteChallenge
 * @return {Array<VoteChallengeAttributes>} 200 - List of votes
 */
router.get('/:challengeId', getAllVotesChallenge);

export default router;
