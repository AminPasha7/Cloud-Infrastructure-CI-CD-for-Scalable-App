import { Router } from 'express';
import { healthController } from '../controllers/HealthController.js';

const r = Router();
r.get('/', healthController);
export default r;
