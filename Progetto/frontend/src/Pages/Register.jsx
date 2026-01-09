import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import {
    TextField,
    IconButton,
    InputAdornment,
} from '@mui/material';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import VpnKeyIcon from '@mui/icons-material/VpnKey'; 

const Register = ({ setUser, userType }) => { 
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "", 
        organizerPin: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const handleClickShowConfirmPassword = () => setShowConfirmPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setError("Le password non coincidono!");
            return; 
        }

        const endpoint = userType === 'organizer' 
            ? "/api/organizzatori/register" 
            : "/api/users/register";      

        try {
            const res = await axios.post(endpoint, formData);
            localStorage.setItem("userInfo", JSON.stringify(res.data));
            localStorage.setItem("token", res.data.token);
            setUser(res.data);
            navigate('/')
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || `Registrazione fallita`);
        }
    };
    
    const roleLabel = userType === 'organizer' ? 'Organizzatore' : 'Utente';
    
    return (
        <div className="w-full flex items-center justify-center">
            <div className="bg-[#f8f5ec] p-4 rounded-lg w-full shadow-none border-0">
                
                <h2 className="text-4xl font-bold mb-5 text-center text-[#557A87]">
                    REGISTRAZIONE
                </h2>
                
                <p className="text-center mb-8 text-lg font-medium text-[#607D8B]">
                    Registrazione come: <span className="font-bold">{roleLabel}</span>
                </p>

                {error && <p className="text-red-500 mb-6 text-sm text-center font-bold">{error}</p>}
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                    
                    {userType === 'organizer' && (
                        <div>
                            <p className="text-xs text-gray-500 mb-2 ml-1 text-left"> Richiesto per organizzatori</p>
                            
                            <TextField
                                label="CODICE PIN ORGANIZZATORE"
                                variant="outlined"
                                fullWidth
                                name="organizerPin"
                                type="password" 
                                value={formData.organizerPin}
                                onChange={handleChange}
                                required
                                sx={{ 
                                    mb: 1, 
                                    '& .MuiOutlinedInput-root': { color: '#2C3E50' }, 
                                      '& .MuiInputLabel-root': { color: '#8dafaf' },
                                      '& .MuiInputLabel-root.Mui-focused': { color: '#557A87' }
                                    }} 
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <VpnKeyIcon sx={{ color: '#8dafaf' }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </div>
                    )}

                    <div>
                        <TextField
                            label="USERNAME"
                            variant="outlined"
                            fullWidth
                            name="username"
                            type="text"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            sx={{ 
                                mb: 1, 
                                '& .MuiOutlinedInput-root': { color: '#2C3E50' }, 
                                  '& .MuiInputLabel-root': { color: '#8dafaf' },
                                  '& .MuiInputLabel-root.Mui-focused': { color: '#557A87' }
                                }} 
                        />
                    </div>
                    
                    <div>
                        <TextField
                            label="EMAIL"
                            variant="outlined"
                            fullWidth
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            sx={{ 
                                mb: 1, 
                                '& .MuiOutlinedInput-root': { color: '#2C3E50' }, 
                                  '& .MuiInputLabel-root': { color: '#8dafaf' },
                                  '& .MuiInputLabel-root.Mui-focused': { color: '#557A87' }
                                }} 
                        />
                    </div>

                    <div>
                        <TextField
                            label="PASSWORD"
                            variant="outlined"
                            fullWidth
                            name='password'
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={handleChange}
                            required
                            sx={{ 
                                mb: 1, 
                                '& .MuiOutlinedInput-root': { color: '#2C3E50' }, 
                                  '& .MuiInputLabel-root': { color: '#8dafaf' },
                                  '& .MuiInputLabel-root.Mui-focused': { color: '#557A87' }
                                }} 
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            edge="end"
                                            sx={{ color: '#8dafaf' }} 
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </div>

                    <div>
                        <TextField
                            label="CONFERMA PASSWORD"
                            variant="outlined"
                            fullWidth
                            name='confirmPassword'
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            error={formData.confirmPassword.length > 0 && formData.password !== formData.confirmPassword} 
                            helperText={formData.confirmPassword.length > 0 && formData.password !== formData.confirmPassword ? "Le password non coincidono" : ""}
                            sx={{ 
                                mb: 1, 
                                '& .MuiOutlinedInput-root': { color: '#2C3E50' }, 
                                  '& .MuiInputLabel-root': { color: '#8dafaf' },
                                  '& .MuiInputLabel-root.Mui-focused': { color: '#557A87' }
                                }} 
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={handleClickShowConfirmPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            edge="end"
                                            sx={{ color: '#8dafaf' }} 
                                        >
                                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        className='w-full bg-[#557A87] text-white py-5 rounded-xl font-extrabold text-3xl uppercase tracking-widest shadow-xl hover:bg-[#3b6270] hover:shadow-2xl transition-all transform hover:scale-[1.02] cursor-pointer border-none mt-4'
                        style={{ fontSize: '28px', height: '70px' }} 
                    >
                    REGISTRATI
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;