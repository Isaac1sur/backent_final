import { createSlice } from '@reduxjs/toolkit'; 

const slice = createSlice({ 
    name: 'player', 
    initialState: { current: null, status:'idle' }, 
    reducers: { 
        play:  (st,{payload})=>{ st.current=payload; st.status='playing'; }, 
        pause: (st)=>{ st.status='paused'; }, 
        stop:  (st)=>{ st.current=null; st.status='idle'; }, 
    }
});

export const { play, pause, stop } = slice.actions; 
export default slice.reducer; 