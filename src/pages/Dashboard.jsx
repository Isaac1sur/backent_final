import { useEffect } from 'react'; 
import { useDispatch, useSelector } from 'react-redux'; 
import { fetchMySongs, removeSong } from '../store/librarySlice'; 
import { play } from '../store/playerSlice'; 
import AudioPlayer from '../components/AudioPlayer'; 

export default function Dashboard(){ 
    const dispatch = useDispatch(); 
    const { items, status } = useSelector(s=>s.library); 

    
    useEffect(()=>{ dispatch(fetchMySongs()); },[dispatch]);

    return (
        <div>
            <h2>Mis canciones</h2> 
            {status==='loading' && <p>Cargando...</p>} 
            <ul>
                {items.map(s=>( 
                    <li key={s.id} style={{display:'flex',gap:8,alignItems:'center'}}> 
                        <span>{s.title} — {s.artist?.name}</span> 
                        <button onClick={()=>dispatch(play(s))}>Reproducir</button> 
                        <button onClick={()=>dispatch(removeSong(s.id))}>Eliminar</button> 
                    </li>
                ))}
            </ul>
            <AudioPlayer/> 
        </div>
    );
}