import express from 'express';
// 1. Importiamo le funzioni dal Controller Organizzatore
import { 
    registerOrganizer, 
    loginOrganizer,
    getMe
} from '../controllers/organizerController.js';

// 2. Importiamo il middleware
import { protect } from '../middlewares/auth.js'; 

const router = express.Router();

// 3. Definiamo le rotte
router.post('/register', registerOrganizer);
router.post('/login', loginOrganizer);

// Rotta protetta per ottenere i dati dell'organizzatore corrente
router.get('/me', protect, (req, res) => {
    res.status(200).json(req.user);
});

export default router;