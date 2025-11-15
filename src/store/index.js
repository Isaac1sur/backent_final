import { configureStore } from '@reduxjs/toolkit'; 
import auth from './authSlice'; 
import library from './librarySlice'; 
import player from './playerSlice'; 
import search from './searchSlice'; 

export const store = configureStore({ 
    // Combina todos los reducers (slices) [cite: 63]
    reducer: { auth, library, player, search }
});
// Nota: en main.jsx envolveremos con <Provider store={store}> 