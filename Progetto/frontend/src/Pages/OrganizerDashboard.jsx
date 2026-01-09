import { useState, useEffect } from "react";
import axios from "axios";
import EventForm from "../components/EventForm";
import EventChat from "../components/EventChat"; 
import EventParticipants from "../components/EventParticipants";

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  
  // Stato per gestire quale chat è aperta
  const [activeChatEventId, setActiveChatEventId] = useState(null);
  
  // Recupero Token e Info
  const storedInfo = JSON.parse(localStorage.getItem("userInfo"));
  const token = storedInfo?.token || localStorage.getItem("token");

  const fetchEvents = async () => {
    try {
      const { data } = await axios.get("/api/events", { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      const now = new Date();
      
      const futureEvents = data.filter(ev => {
        const eventStart = new Date(ev.date);
        
        const visibilityLimit = new Date(eventStart.getTime() + 30 * 60000);
        
        return now < visibilityLimit;
      });
      
      setEvents(futureEvents); 

    } catch (error) {
      console.error("Errore recupero eventi:", error);
    }
  };

  useEffect(() => { 
      if(token) fetchEvents(); 
  }, [token]);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{color: "#333"}}>Dashboard Organizzatore</h2>

      <EventForm token={token} onEventCreated={fetchEvents} />

      <h3 style={{marginTop: "40px", borderBottom: "2px solid #ddd", paddingBottom: "10px", color: "#333"}}>
        I Tuoi Eventi in Programma
      </h3>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "20px", marginTop: "20px" }}>
        {events.length > 0 ? (
            events.map((ev) => (
            <div key={ev._id} style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", backgroundColor: "#fff", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
                    <h4 style={{margin: "0", fontSize: "1.2rem", color: "#2c3e50", maxWidth: "70%"}}>{ev.title}</h4>
                    <button 
                        onClick={() => setActiveChatEventId(activeChatEventId === ev._id ? null : ev._id)}
                        style={{ 
                            backgroundColor: activeChatEventId === ev._id ? "#dc3545" : "#ffc107", 
                            color: activeChatEventId === ev._id ? "white" : "black",
                            border: "none", padding: "5px 10px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold", fontSize: "0.85rem", whiteSpace: "nowrap"
                        }}
                    >
                        {activeChatEventId === ev._id ? "Chiudi Chat" : "💬 Chat"}
                    </button>
                </div>

                <p style={{fontSize: "0.9rem", color: "#555", lineHeight: "1.5"}}>
                    📅 {new Date(ev.date).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })} <br/> 
                    📍 {ev.location}
                </p>
                <p style={{fontSize: "0.9rem", color: "#666", fontStyle: "italic", background:"#f9f9f9", padding:"5px", borderRadius:"4px"}}>
                    {ev.description}
                </p>
                
                <hr style={{ margin: "15px 0", borderTop: "1px solid #eee" }} />
                
                <EventParticipants 
                    event={ev} 
                    isOrganizer={true} 
                    onUpdateEvent={(updatedEvent) => {
                        setEvents(prevEvents => 
                            prevEvents.map(e => e._id === updatedEvent._id ? updatedEvent : e)
                        );
                    }}
                />

                {activeChatEventId === ev._id && (
                    <div style={{ marginTop: "15px" }}>
                        <EventChat 
                            eventId={ev._id} 
                            onClose={() => setActiveChatEventId(null)} 
                            userToken={token} 
                        />
                    </div>
                )}

            </div>
            ))
        ) : (
            <p style={{ color: "white", fontStyle: "italic", fontSize: "1.2rem" }}>Nessun evento futuro in programma.</p>
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;