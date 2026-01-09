import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const navigate = useNavigate();

    const handleLogoutClick = () => {
        if (onLogout) {
            onLogout();
        }
        navigate("/auth");
    };

    return (
        // USA LA CLASSE CSS 'header-bar' PER POSIZIONAMENTO E SPAZIATURA
        <div className='header-bar'> 
            
            {/* SINISTRA: LOGO GRANDE */}
            <Link to="/" className="brand-logo">
                VieniConNoi
            </Link> 

            <div>
                {user ? (
                    <div className="flex items-center gap-4">
                        {/* Saluto */}
                        <span className="text-xl text-white hidden sm:inline-block font-medium drop-shadow-md">
                            Ciao, <span className="font-bold uppercase">{user.username}</span>
                        </span>
                        
                        {/* TASTO ESCI - Stile coerente con il nuovo design */}
                        <button 
                            onClick={handleLogoutClick}
                            className='top-link'
                            style={{ 
                                fontSize: '18px', 
                                border: '2px solid rgba(255,255,255,0.8)',
                                backgroundColor: 'rgba(211, 47, 47, 0.8)', 
                                padding: '8px 20px'
                            }}
                        >
                            ESCI
                        </button>
                    </div>
                ) : (
                    <Link 
                        className='top-link' 
                        to="/auth"
                    >
                        ACCEDI / REGISTRATI
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;