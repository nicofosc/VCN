import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./Pages/Home"; 
import AuthSelection from "./Pages/AuthSelection"; 
import NotFound from "./components/NotFound";

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const storedUserInfo = localStorage.getItem("userInfo");
    
    if (storedUserInfo) {
      try {
        const foundUser = JSON.parse(storedUserInfo);
        setUser(foundUser); 
      } catch (err) {
        console.error("Errore parsing utente", err);
        localStorage.removeItem("userInfo");
        localStorage.removeItem("token");
        setUser(null);
      }
    }
    setIsLoading(false); 
  }, []);

  //  FUNZIONE LOGOUT
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("userInfo");
    localStorage.removeItem("token");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#8dafaf] flex items-center justify-center">
        <div className="text-xl text-white font-bold">Caricamento in corso...</div>
      </div>
    );
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        
        <Route 
          path="/auth" 
          element={ 
            user ? <Navigate to='/' /> : <AuthSelection setUser={setUser}/> 
          } 
        />                
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;