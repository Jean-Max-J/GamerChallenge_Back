import express from 'express';

import { getAllPlatforms } from '../controllers/platformController';

const router = express.Router();

router.get('/platforms', getAllPlatforms);

export default router;
