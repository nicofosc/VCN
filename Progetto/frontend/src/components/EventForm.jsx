import { useState } from "react";
import axios from "axios";

const EventForm = ({ token, onEventCreated }) => {
  const [formData, setFormData] = useState({ title: "", description: "", date: "", location: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const config = { headers: { Authorization: `Bearer ${token}` } };
    
    try {
      await axios.post("/api/events", formData, config);
      alert("Evento creato con successo!");
      setFormData({ title: "", description: "", date: "", location: "" });
      if (onEventCreated) onEventCreated(); 
    } catch (error) {
      alert("Errore nella creazione");
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "20px", marginBottom: "20px", borderRadius: "8px", background: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
      <h3>📅 Aggiungi Nuovo Evento</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input 
          type="text" placeholder="Titolo Evento" required 
          value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <div style={{ display: "flex", gap: "10px" }}>
            <input 
              type="datetime-local" required 
              value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}
              style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
            />
            <input 
              type="text" placeholder="Luogo" 
              value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}
              style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
            />
        </div>
        <textarea 
          placeholder="Descrizione dell'evento..." rows="3"
          value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", resize: "none" }}
        />
        <button type="submit" style={{ backgroundColor: "#28a745", color: "white", padding: "10px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          Crea Evento
        </button>
      </form>
    </div>
  );
};

export default EventForm;