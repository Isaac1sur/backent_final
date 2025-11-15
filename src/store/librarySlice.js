import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'; 
import api from '../api'; 

// Thunks asíncronos para interactuar con la API [cite: 83]
export const fetchMySongs = createAsyncThunk('library/fetchMySongs', async ()=>{
    const { data } = await api.get('/me/songs'); return data; 
});

export const addSong = createAsyncThunk('library/addSong', async (songId)=>{ 
    await api.post(`/me/songs/${songId}`); const { data } = await api.get('/me/songs'); return data; 
});

export const removeSong = createAsyncThunk('library/removeSong', async (songId)=>{ 
    await api.delete(`/me/songs/${songId}`); const { data } = await api.get('/me/songs'); return data; 
});

const slice = createSlice({ 
    name: 'library', 
    initialState: { items: [], status:'idle' }, 
    reducers: {}, 
    extraReducers: (b)=>{ 
        b
            // Maneja estados de las llamadas asíncronas
            .addCase(fetchMySongs.pending, (st)=>{ st.status='loading'; }) 
            .addCase(fetchMySongs.fulfilled, (st,{payload})=>{ st.items=payload; st.status='idle'; }) 
            .addCase(addSong.fulfilled,     (st,{payload})=>{ st.items=payload; }) 
            .addCase(removeSong.fulfilled,  (st,{payload})=>{ st.items=payload; }); 
    }
});

export default slice.reducer; 