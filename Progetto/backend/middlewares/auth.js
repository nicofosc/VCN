import User from "../models/User.js";
import Organizzatore from "../models/Organizzatore.js"; 
import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        try {
            token = req.headers.authorization.split(" ")[1];
            
            
            const decoded = jwt.verify(token, process.env.JWT_SECRET); 
            const { id, role } = decoded;

            let entity = null;
            
            if (role === 'organizer') {
                entity = await Organizzatore.findById(id).select("-password");
            } else if (role === 'user') {
                entity = await User.findById(id).select("-password");
            }

            if (!entity) {
                return res.status(401).json({ message: "Non autorizzato, token utente/organizzatore non trovato." });
            }

           
            req.user = entity; 
            req.user.role = role; 

            return next();
            
        } catch (err) {
            console.error("Verifica codice fallita: ", err.message);
            return res.status(401).json({ message: "Non autorizzato, codice non valido." });
        }
    }
    
    return res.status(401).json({ message: "Non autorizzato, token mancante." });
};