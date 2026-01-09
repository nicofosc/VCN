import express from 'express';
// Importiamo le funzioni dal Controller 
import { 
    registerUser, 
    loginUser, 
    getMe 
} from '../controllers/userController.js'; 

//  Importiamo il middleware di protezione
import { protect } from '../middlewares/auth.js'; 

const router = express.Router();

// Definiamo le rotte collegandole alle funzioni del controller
router.post('/register', registerUser);
router.post('/login', loginUser);

// La rotta 'me' ha bisogno prima del middleware 'protect', poi del controller 'getMe'
router.get('/me', protect, getMe);

export default router;