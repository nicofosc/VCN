import Organizzatore from '../models/Organizzatore.js'; 
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};


export const registerOrganizer = async (req, res) => {
  const { username, email, password, organizerPin } = req.body;

  try {
    
    if (organizerPin !== process.env.ORGANIZER_PIN) {
        return res.status(403).json({ message: 'PIN Organizzatore errato. Accesso negato.' });
    }

    const organizerExists = await Organizzatore.findOne({ email });
    if (organizerExists) {
      return res.status(400).json({ message: 'Organizzatore già esistente' });
    }

    const organizer = await Organizzatore.create({
      username,
      email,
      password,
    });

    if (organizer) {
      res.status(201).json({
        _id: organizer._id,
        username: organizer.username,
        email: organizer.email,
        role: "organizer",
        token: generateToken(organizer._id, "organizer"),
      });
    } else {
      res.status(400).json({ message: 'Dati non validi' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginOrganizer = async (req, res) => {
  const { email, password } = req.body;

  try {
    const organizer = await Organizzatore.findOne({ email });

    if (organizer && (await organizer.matchPassword(password))) {
      res.json({
        _id: organizer._id,
        username: organizer.username,
        email: organizer.email,
        role: "organizer",
        token: generateToken(organizer._id, "organizer"),
      });
    } else {
      res.status(401).json({ message: 'Credenziali non valide' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
    res.status(200).json(req.user);
};