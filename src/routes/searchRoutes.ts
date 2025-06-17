import { Router } from 'express';
import { searchByQuery } from '../controllers/searchController';

const router = Router();

router.get('/search', searchByQuery);

export default router;
