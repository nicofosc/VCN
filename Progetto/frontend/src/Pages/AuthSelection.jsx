import React, { useState } from 'react';
import Login from './Login'; 
import Register from './Register'; 
import { Box, Tabs, Tab, Button } from '@mui/material'; 

const AuthSelection = ({ setUser }) => {
    
    const [activeTab, setActiveTab] = useState(0); 
    const [userType, setUserType] = useState('user'); 

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const handleTypeChange = (type) => {
        setUserType(type);
    };

    const TabPanel = (props) => {
        const { children, index, value, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && (
                    <Box sx={{ p: 1 }}> 
                        {children}
                    </Box>
                )}
            </div>
        );
    }

    const buttonStyle = (type) => ({
        flexGrow: 1,
        margin: '0 8px',
        backgroundColor: userType === type ? '#557A87' : '#e0e0e0', 
        color: userType === type ? 'white' : '#607D8B',
        fontWeight: 'bold',
        boxShadow: 'none',
        '&:hover': {
            backgroundColor: userType === type ? '#3b5c6b' : '#d5d5d5',
        },
    });

  return (
    <div className="flex items-center justify-center min-h-screen w-full py-10">
        
        <div 
            className="card-container relative" 
            style={{ 
                padding: '40px', 
                maxWidth: '600px', 
                height: 'auto', 
                overflow: 'visible' 
            }}
        >
            
            <span className="welcome-icon">👋</span>
            <h1 className="title" style={{ fontSize: '42px' }}>Benvenuto!</h1>
            <p className="subtitle" style={{ marginBottom: '20px' }}>
                La piattaforma per i tuoi eventi.
            </p>

            <Box sx={{ display: 'flex', justifyContent: 'space-around', mb: 3, mt: 2 }}>
                <Button 
                    variant="contained" 
                    sx={buttonStyle('user')} 
                    onClick={() => handleTypeChange('user')}
                >
                    Utente 
                </Button>
                <Button 
                    variant="contained" 
                    sx={buttonStyle('organizer')}
                    onClick={() => handleTypeChange('organizer')}
                >
                    Organizzatore
                </Button>
            </Box>
            
            <Box sx={{ borderBottom: 1, borderColor: '#ddd', marginBottom: '30px' }}>
                <Tabs 
                    value={activeTab} 
                    onChange={handleTabChange} 
                    centered
                    TabIndicatorProps={{ style: { backgroundColor: '#3b8ea5' } }} 
                    sx={{ 
                        '& .MuiTab-root': { 
                            color: '#607D8B', 
                            fontFamily: 'Poppins, sans-serif', 
                            fontWeight: '500',
                            fontSize: '16px' 
                        }, 
                        '& .Mui-selected': { color: '#3b8ea5 !important', fontWeight: '700' } 
                    }}
                >
                    <Tab label="Accedi" />
                    <Tab label="Registrati" />
                </Tabs>
            </Box>
            
            <TabPanel value={activeTab} index={0}>
                <Login setUser={setUser} userType={userType} /> 
            </TabPanel>
            
            <TabPanel value={activeTab} index={1}>
                <Register setUser={setUser} userType={userType} /> 
            </TabPanel>
        </div>
    </div>
);
};

export default AuthSelection;