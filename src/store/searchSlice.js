import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'; 
import api from '../api'; 

// Thunks para diferentes tipos de búsqueda [cite: 121, 125, 129, 133]
export const searchSongs = createAsyncThunk('search/songs', async (q)=>{
    const { data } = await api.get('/search/songs', { params:{ q } }); 
    return data; 
});

export const searchArtists = createAsyncThunk('search/artists', async (q)=>{
    const { data } = await api.get('/search/artists', { params:{ q } }); 
    return data; 
});

export const fetchArtistAlbums = createAsyncThunk('search/artistAlbums', async (artistId)=>{
    const { data } = await api.get(`/artists/${artistId}/albums`); 
    return { artistId, data }; 
});

export const fetchAlbumSongs = createAsyncThunk('search/albumSongs', async (albumId)=>{
    const { data } = await api.get(`/albums/${albumId}/songs`); 
    return { albumId, data }; 
});

const slice = createSlice({ 
    name: 'search', 
    initialState: { songs:[], artists:[], albumsByArtist:{}, songsByAlbum:{} }, 
    reducers: {}, 
    extraReducers: (b)=>{ 
        b
            .addCase(searchSongs.fulfilled,(st,{payload})=>{ st.songs=payload; }) 
            .addCase(searchArtists.fulfilled,(st,{payload})=>{ st.artists=payload; }) 
            .addCase(fetchArtistAlbums.fulfilled,(st,{payload})=>{ 
                st.albumsByArtist[payload.artistId]=payload.data; 
            })
            .addCase(fetchAlbumSongs.fulfilled,(st,{payload})=>{ 
                st.songsByAlbum[payload.albumId]=payload.data; 
            });
    }
});

export default slice.reducer; 