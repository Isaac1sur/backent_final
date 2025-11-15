import { createSlice } from '@reduxjs/toolkit'; 
import { getSession, clearSession } from '../auth'; 

const slice = createSlice({ 
    name: 'auth', 
    // Inicializa el token leyendo la cookie [cite: 71]
    initialState: { token: getSession() || null, user: null },
    reducers: { 
        setToken: (st, {payload}) => { st.token = payload; },
        setUser:  (st, {payload}) => { st.user  = payload; }, 
        // Limpia el estado y la cookie [cite: 75]
        logout:   (st) => { st.token=null; st.user=null; clearSession(); },
    }
});

export const { setToken, setUser, logout } = slice.actions; 
export default slice.reducer; 