import { Router } from 'express';
import { runAutomation, getHistory, getStatus } from '../controllers/automationController';
import { uploadPdf } from '../controllers/uploadController';
import multer from 'multer';
import { auth } from '../middlewares/auth';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.use(auth); // Protect all routes

router.post('/run', runAutomation);
router.post('/upload-pdf', upload.single('file'), uploadPdf);
router.get('/history', getHistory);
router.get('/status', getStatus);

export default router;
