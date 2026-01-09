import React from 'react';
import { Link } from 'react-router-dom';
import OrganizerDashboard from './OrganizerDashboard';
import UserDashboard from './UserDashboard';

const Home = ({user, error}) => {
    return (
        // STRUTTURA GENERALE
        <div className={`w-full flex flex-col items-center ${!user ? 'min-h-screen justify-center bg-[#8dafaf]' : 'h-[calc(100vh-100px)] bg-[#8dafaf]'}`}>
            
            {error && <p className='fixed top-5 right-5 bg-red-500 text-white p-3 rounded shadow-lg z-50'>{error}</p>}
            
            {user ? (
                // --- UTENTE LOGGATO ---
                <div className="flex-1 flex flex-col w-[90%] max-w-7xl mt-4 mb-4 overflow-hidden shadow-2xl rounded-xl">
                    <div className="bg-white p-4 flex justify-between items-center border-b border-gray-200 shrink-0">
                        <div>
                            <h2 className='text-2xl font-bold text-gray-800'>
                                Ciao, {user.username} 👋
                            </h2>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex-1 overflow-hidden relative">
                        {user.role === 'organizer' ? <OrganizerDashboard /> : <UserDashboard />}
                    </div> 
                </div> 
            ) : (
                // --- UTENTE NON LOGGATO (BENVENUTO) ---
                <div className="flex justify-center items-center w-full h-full px-4">
                    
                    <div className="bg-[#f8f5ec] p-6 rounded-[60px] shadow-[0_20px_60px_rgba(255,193,7,0.6)] border-8 border-[#fce08e] text-center w-full max-w-[600px] min-h-[550px] flex flex-col justify-center items-center gap-2">
                        
                        <div className="text-[120px] animate-bounce leading-none mb-4">
                            👋
                        </div>

                        <h2 className='text-7xl md:text-8xl font-extrabold text-[#8dafaf] drop-shadow-sm tracking-tight m-0 leading-tight'>
                            Benvenuto!
                        </h2> 
                        
                        <p className='text-3xl md:text-4xl font-bold text-gray-600 leading-tight mt-4'>
                            La piattaforma per i tuoi eventi.
                        </p>

                        <p className="text-xl text-gray-500 font-normal mb-6">
                            Clicca qui sotto per iniziare:
                        </p>
                        
                        <Link 
                            className="text-4xl md:text-5xl font-black text-[#8dafaf] hover:text-[#6a9090] transition transform hover:scale-110 cursor-pointer p-4"
                            style={{ textDecoration: 'none' }}
                            to="/auth"
                        >
                            ACCEDI / REGISTRATI ➜
                        </Link>
                        
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;