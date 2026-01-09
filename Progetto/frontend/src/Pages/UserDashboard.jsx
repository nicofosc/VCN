import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Calendar, dateFnsLocalizer, Views } from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import "react-big-calendar/lib/css/react-big-calendar.css"; 
import it from "date-fns/locale/it"; 
import EventChat from "../components/EventChat"; 
import EventParticipants from "../components/EventParticipants"; 

const locales = { "it": it };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

const UserDashboard = () => {
  const [events, setEvents] = useState([]);
  const [bannedEvents, setBannedEvents] = useState([]); 
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState(Views.MONTH);

  const storedInfo = JSON.parse(localStorage.getItem("userInfo"));
  const token = storedInfo?.token;
  const currentUserId = storedInfo?.id || storedInfo?._id; 

  const fetchEvents = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get("/api/events", config);
      const now = new Date(); 
      
      const myBans = data.filter(ev => {
          if (!ev.bannedUsers) return false;
          return ev.bannedUsers.some(u => {
              const uId = typeof u === 'string' ? u : u._id;
              return uId === currentUserId;
          });
      });
      setBannedEvents(myBans);

      // --- PREPARAZIONE EVENTI CALENDARIO ---
      const calendarEvents = data
        .map(ev => ({
          ...ev, 
          start: new Date(ev.date),
          end: new Date(new Date(ev.date).getTime() + 60 * 60 * 1000), 
          title: ev.title
        }))
        .filter(ev => {
            const visibilityLimit = new Date(ev.start.getTime() + 30 * 60000);
            return now < visibilityLimit;
        });
        
      setEvents(calendarEvents);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { if(token) fetchEvents(); }, [token]);

  const onNavigate = useCallback((newDate) => setDate(newDate), [setDate]);
  const onView = useCallback((newView) => setView(newView), [setView]);
  
  const handleSelectEvent = (event) => { setSelectedEvent(event); setShowChat(false); };
  const closeModal = () => { setSelectedEvent(null); setShowChat(false); };

  const isParticipating = (ev) => {
    if(!ev || !ev.participants) return false;
    return ev.participants.some(p => {
        const pId = typeof p === 'string' ? p : p._id;
        return pId === currentUserId;
    });
  };

  const isBannedFromEvent = (ev) => {
      if(!ev || !ev.bannedUsers) return false;
      return ev.bannedUsers.some(u => {
          const uId = typeof u === 'string' ? u : u._id;
          return uId === currentUserId;
      });
  };

  const toggleParticipation = async () => {
    if(!selectedEvent) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`/api/events/${selectedEvent._id}/toggle-participation`, {}, config);
      await fetchEvents(); 
      
      
      setEvents(prevEvents => {
          return prevEvents; 
      });
      
      closeModal(); 

    } catch (error) { 
        const msg = error.response?.data?.message || "Errore partecipazione";
        alert(msg); 
    }
  };

  const dayPropGetter = (date) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const currentDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    if (currentDay < today) {
      return { 
        style: { backgroundColor: '#e0e0e0', color: '#999', cursor: 'not-allowed' } 
      };
    }
    return {};
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden", padding: "10px" }}>
      
      <h2 style={{color: "black", margin: "0 0 10px 0", fontSize: "1.5rem", fontWeight: "bold" }}>
        📅 Calendario Eventi
      </h2>

      {bannedEvents.length > 0 && (
        <div style={{ 
            backgroundColor: "#ffe6e6", 
            border: "1px solid #ff4d4d", 
            borderRadius: "8px", 
            padding: "10px 15px", 
            marginBottom: "15px",
            color: "#b30000"
        }}>
            <strong style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "1rem" }}>
                ⚠️ Attenzione: Sei stato rimosso dai seguenti eventi
            </strong>
            <ul style={{ margin: "5px 0 0 20px", padding: 0 }}>
                {bannedEvents.map(ev => (
                    <li key={ev._id} style={{ fontSize: "0.9rem" }}>
                        {ev.title} ({new Date(ev.date).toLocaleDateString()})
                    </li>
                ))}
            </ul>
        </div>
      )}

      <div style={{ flex: 1, backgroundColor: "white", padding: "10px", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", minHeight: 0 }}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: "100%", width: "100%" }} 
          culture="it"
          date={date}           
          onNavigate={onNavigate} 
          view={view}           
          onView={onView}       
          onSelectEvent={handleSelectEvent}
          dayPropGetter={dayPropGetter}
          messages={{
            next: "SUCC", previous: "PREC", today: "OGGI", month: "MESE", week: "SETT", day: "GIORNO", agenda: "AGENDA",
            date: "DATA", time: "ORA", event: "EVENTO", noEventsInRange: "Nessun evento."
          }}
          eventPropGetter={(event) => {
             const participating = isParticipating(event);
             const banned = isBannedFromEvent(event);
             let bgColor = "#3174ad"; 
             if (participating) bgColor = "#28a745"; 
             if (banned) bgColor = "#6c757d"; 

             return { style: { backgroundColor: bgColor, fontSize: "0.9rem" } };
          }}
        />
      </div>

      {selectedEvent && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
        }}>
          <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", width: "90%", maxWidth: "600px", maxHeight: "80vh", overflowY: "auto", position: "relative", border: "3px solid #8dafaf" }}>
            <button onClick={closeModal} style={{ position: "absolute", top: "10px", right: "10px", background: "transparent", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "#666" }}>✖</button>
            <h2 style={{ marginTop: 0, color: "#333", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>{selectedEvent.title}</h2>
            <div style={{ margin: "10px 0", fontSize: "1rem", color: "#333" }}>
               <p>🗓️ <strong>Data:</strong> {format(selectedEvent.start, "dd MMMM yyyy, HH:mm")}</p>
               <p>📍 <strong>Luogo:</strong> {selectedEvent.location}</p>
            </div>
            <div style={{ backgroundColor: "#f0f4f8", padding: "10px", borderRadius: "5px", fontSize: "1rem", color: "#222", marginBottom: "15px", borderLeft: "4px solid #8dafaf" }}>
              {selectedEvent.description || "Nessuna descrizione fornita."}
            </div>
            
            <EventParticipants event={selectedEvent} />

            {isBannedFromEvent(selectedEvent) ? (
                <div style={{ marginTop: "20px", padding: "10px", backgroundColor: "#ffe6e6", color: "#cc0000", border: "1px solid #ffcccc", borderRadius: "5px", textAlign: "center", fontWeight: "bold" }}>
                    🚫 Non puoi partecipare a questo evento poichè sei stato rimosso dall'organizzatore.
                </div>
            ) : (
                <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button onClick={toggleParticipation} style={{ flex: 1, padding: "10px", fontSize: "1rem", backgroundColor: isParticipating(selectedEvent) ? "#dc3545" : "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
                    {isParticipating(selectedEvent) ? "❌ Annulla" : "✅ Partecipa"}
                </button>
                {isParticipating(selectedEvent) && (
                    <button onClick={() => setShowChat(!showChat)} style={{ flex: 1, padding: "10px", fontSize: "1rem", backgroundColor: "#ffc107", color: "#000", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
                    {showChat ? "Chiudi Chat" : "💬 Chat"}
                    </button>
                )}
                </div>
            )}
            
            {showChat && !isBannedFromEvent(selectedEvent) && <div style={{ marginTop: "15px" }}><EventChat eventId={selectedEvent._id} onClose={() => setShowChat(false)} userToken={token} /></div>}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;