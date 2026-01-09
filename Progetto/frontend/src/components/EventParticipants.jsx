import React from "react";
import axios from "axios";

const EventParticipants = ({ event, isOrganizer, onUpdateEvent }) => {
  const participants = event?.participants || [];
  // Recuperiamo anche la lista dei bannati (se esiste)
  const bannedUsers = event?.bannedUsers || [];

  // Funzione BANNA
  const handleKick = async (userId, userName) => {
    if (!window.confirm(`Vuoi rimuovere e bloccare ${userName}?`)) return;

    try {
        const storedInfo = JSON.parse(localStorage.getItem("userInfo"));
        const token = storedInfo?.token || localStorage.getItem("token");

        const response = await axios.patch(
            `/api/events/${event._id}/remove-participant`,
            { userIdToRemove: userId },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        
        if (onUpdateEvent) onUpdateEvent(response.data.event);
        alert("Utente bloccato da questo evento.");

    } catch (error) {
        alert(error.response?.data?.message || "Errore");
    }
  };

  // Funzione SBANNA 
  const handleUnban = async (userId, userName) => {
    if (!window.confirm(`Vuoi riabilitare ${userName} a partecipare?`)) return;

    try {
        const storedInfo = JSON.parse(localStorage.getItem("userInfo"));
        const token = storedInfo?.token || localStorage.getItem("token");

        const response = await axios.patch(
            `/api/events/${event._id}/unban-participant`,
            { userIdToUnban: userId },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        
        if (onUpdateEvent) onUpdateEvent(response.data.event);
        alert("Utente riabilitato.");

    } catch (error) {
        alert(error.response?.data?.message || "Errore");
    }
  };

  return (
    <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
      
      {/* --- SEZIONE 1: PARTECIPANTI ATTIVI --- */}
      <h4 style={{ margin: "0 0 10px 0", color: "#557A87", display: "flex", alignItems: "center", gap: "8px", fontSize: "1.1rem" }}>
        👥 Partecipanti
        <span style={{ fontSize: "0.8em", color: "#555", backgroundColor: "#fff", padding: "2px 8px", borderRadius: "12px", border: "1px solid #ddd" }}>
          {participants.length}
        </span>
      </h4>

      <div style={{ backgroundColor: "#F7F5EB", padding: "15px", borderRadius: "8px", border: "1px solid #e0e0e0", maxHeight: "150px", overflowY: "auto", marginBottom: "20px" }}>
        {participants.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {participants.map((p) => (
              <li key={p._id} style={{ padding: "8px 0", borderBottom: "1px solid #e5e5e5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{color: "#2C3E50", fontWeight: "500"}}>
                    🔵 {p.username || p.email}
                </span>
                {isOrganizer && (
                    <button onClick={() => handleKick(p._id, p.username)} style={{ backgroundColor: "#e74c3c", color: "white", border: "none", padding: "4px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "0.7rem", fontWeight: "bold" }}>
                        CACCIA 🚫
                    </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ textAlign: "center", padding: "10px", color: "#888", fontStyle: "italic" }}>
             <p style={{ margin: 0 }}>Nessun partecipante attivo.</p>
             {!isOrganizer && <p style={{ fontSize: "0.8rem", color: "#557A87", fontWeight: "bold" }}>Sii il primo a unirti! 🚀</p>}
          </div>
        )}
      </div>

      {/* --- SEZIONE 2: UTENTI BANNATI (Solo Organizzatore) --- */}
      {isOrganizer && bannedUsers.length > 0 && (
        <div style={{ marginTop: "15px", borderTop: "1px dashed #ccc", paddingTop: "10px" }}>
            <h5 style={{ margin: "0 0 10px 0", color: "#c0392b", fontSize: "1rem" }}>
                ⛔ Utenti Bloccati ({bannedUsers.length})
            </h5>
            <div style={{ backgroundColor: "#fff0f0", padding: "10px", borderRadius: "8px", border: "1px solid #ffcccc" }}>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {bannedUsers.map((u) => (
                        <li key={u._id} style={{ padding: "5px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ color: "#c0392b", textDecoration: "line-through" }}>
                                {u.username || u.email}
                            </span>
                            <button 
                                onClick={() => handleUnban(u._id, u.username)}
                                style={{ backgroundColor: "#27ae60", color: "white", border: "none", padding: "4px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "0.7rem", fontWeight: "bold" }}
                            >
                                SBANNA ✅
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      )}

    </div>
  );
};

export default EventParticipants;