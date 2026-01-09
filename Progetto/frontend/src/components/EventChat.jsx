import { useState, useEffect, useRef } from "react";
import axios from "axios";

const EventChat = ({ eventId, onClose, userToken }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null); // Per lo scroll automatico

  const config = { headers: { Authorization: `Bearer ${userToken}` } };

  const fetchMessages = async () => {
    try {
      const { data } = await axios.get(`/api/events/${eventId}/chat`, config);
      setMessages(data);
    } catch (error) {
      console.error("Errore chat", error);
    }
  };

  // Scroll automatico in basso quando arrivano messaggi
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [eventId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    try {
      await axios.post(`/api/events/${eventId}/chat`, { content: newMessage }, config);
      setNewMessage("");
      fetchMessages();
    } catch (error) {
      console.error("Errore invio", error);
    }
  };

  return (
    <div style={{ border: "1px solid #333", padding: "10px", marginTop: "10px", background: "#fff", borderRadius: "8px", display: "flex", flexDirection: "column", height: "350px" }}>
      
      {/* HEADER CHAT */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", borderBottom: "1px solid #eee", paddingBottom: "5px" }}>
        <h4 style={{ margin: 0 }}>💬 Chat Evento</h4>
        <button onClick={onClose} style={{ background: "transparent", border: "1px solid #ccc", cursor: "pointer", borderRadius: "50%", width: "30px", height: "30px", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
      </div>
      
      {/* AREA MESSAGGI */}
      <div style={{ flex: 1, overflowY: "auto", marginBottom: "10px", padding: "10px", background: "#fdfdfd", border: "1px solid #eee", borderRadius: "4px" }}>
        {messages.length === 0 && <p style={{color: "#888", fontStyle: "italic", textAlign: "center"}}>Nessun messaggio. Inizia la conversazione!</p>}
        
        {messages.map((msg, idx) => {
          const isOrganizer = msg.senderRole === 'organizer';
          return (
            <div key={idx} style={{ 
              marginBottom: "8px", 
              padding: "8px", 
              borderRadius: "8px", 
              backgroundColor: isOrganizer ? "#fff3cd" : "#f1f1f1", 
              borderLeft: isOrganizer ? "4px solid #ffc107" : "4px solid #0d6efd"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <strong style={{ color: isOrganizer ? '#856404' : '#0d6efd', fontSize: "0.9rem" }}>
                  {msg.senderName} 
                  {/* BADGE ADMIN */}
                  {isOrganizer && <span style={{ marginLeft: "5px", backgroundColor: "#ffc107", color: "#000", fontSize: "0.7em", padding: "2px 5px", borderRadius: "4px" }}>ADMIN</span>}
                </strong>
                <span style={{ fontSize: "0.7rem", color: "#999" }}>
                    {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
              <div style={{ wordBreak: "break-word" }}>{msg.content}</div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT */}
      <form onSubmit={sendMessage} style={{ display: "flex", gap: "5px" }}>
        <input 
          style={{ flex: 1, padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} 
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)} 
          placeholder="Scrivi un messaggio..." 
        />
        <button type="submit" style={{ padding: "10px 20px", background: "#0d6efd", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>Invia</button>
      </form>
    </div>
  );
};

export default EventChat;