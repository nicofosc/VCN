import Event from '../models/Event.js';
import Message from '../models/Message.js';


export const createEvent = async (req, res) => {
    if (req.user.role !== 'organizer') {
        return res.status(403).json({ message: "Solo gli organizzatori possono creare eventi." });
    }
    try {
        const { title, description, date, location } = req.body;
        const event = await Event.create({
            title, description, date, location,
            organizer: req.user._id
        });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const getEvents = async (req, res) => {
    try {
        const events = await Event.find()
            .populate('organizer', 'username email')
            .populate('participants', 'username email')
            .populate('bannedUsers', 'username email') 
            .sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const toggleParticipation = async (req, res) => {
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: "Solo gli utenti possono partecipare." });
    }
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Evento non trovato" });

        const userId = req.user._id;

        if (event.bannedUsers && event.bannedUsers.includes(userId)) {
            return res.status(403).json({ 
                message: "🚫 Sei stato rimosso dall'organizzatore e non puoi più partecipare a questo evento." 
            });
        }

        if (event.participants.includes(userId)) {
            event.participants = event.participants.filter(id => id.toString() !== userId.toString());
            await event.save();
            return res.json({ message: "Partecipazione annullata", joined: false });
        } else {
            event.participants.push(userId);
            await event.save();
            return res.json({ message: "Partecipazione confermata", joined: true });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const sendMessage = async (req, res) => {
    try {
        const { content } = req.body;
        const newMessage = await Message.create({
            event: req.params.id,
            senderId: req.user._id,
            senderName: req.user.username,
            senderRole: req.user.role,
            content
        });
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const getMessages = async (req, res) => {
    try {
        const messages = await Message.find({ event: req.params.id }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const removeParticipant = async (req, res) => {
    if (req.user.role !== 'organizer') {
        return res.status(403).json({ message: "Solo gli organizzatori possono gestire i partecipanti." });
    }

    try {
        const eventId = req.params.id;
        const { userIdToRemove } = req.body;

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: "Evento non trovato" });

        if (event.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Non sei l'organizzatore." });
        }

        // Rimuovi dai partecipanti
        event.participants = event.participants.filter(id => id.toString() !== userIdToRemove);

        // Aggiungi ai bannati 
        if (!event.bannedUsers.includes(userIdToRemove)) {
            event.bannedUsers.push(userIdToRemove);
        }

        await event.save();

        await event.populate('participants', 'username email');
        await event.populate('bannedUsers', 'username email'); 

        res.status(200).json({ message: "Utente rimosso e bloccato.", event });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
export const unbanParticipant = async (req, res) => {
    if (req.user.role !== 'organizer') {
        return res.status(403).json({ message: "Solo gli organizzatori possono gestire i ban." });
    }

    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Evento non trovato" });

        if (event.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Non sei l'organizzatore." });
        }

        const { userIdToUnban } = req.body;

        // Rimuovi l'utente dalla lista bannedUsers
        event.bannedUsers = event.bannedUsers.filter(id => id.toString() !== userIdToUnban);

        await event.save();

        // Ripopoliamo per aggiornare la vista
        await event.populate('participants', 'username email');
        await event.populate('bannedUsers', 'username email');

        res.status(200).json({ message: "Utente riabilitato.", event });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
