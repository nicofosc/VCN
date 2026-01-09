import express from 'express';
import { 
    createEvent, 
    getEvents,
    toggleParticipation,
    sendMessage, 
    getMessages,
    removeParticipant,
    unbanParticipant 
} from '../controllers/eventController.js'; 

import { protect } from '../middlewares/auth.js'; 

const router = express.Router();


router.get('/', getEvents);

router.post('/', protect, createEvent);

router.post('/:id/toggle-participation', protect, toggleParticipation);

router.patch('/:id/remove-participant', protect, removeParticipant);

router.patch('/:id/unban-participant', protect, unbanParticipant);


// --- GESTIONE CHAT ---

router.post('/:id/chat', protect, sendMessage);

router.get('/:id/chat', protect, getMessages);

export default router;