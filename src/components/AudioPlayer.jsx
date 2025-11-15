import { useEffect, useRef } from 'react'; 
import { useSelector } from 'react-redux'; 

export default function AudioPlayer(){ 
    const audioRef = useRef(null); 
    const current = useSelector(s=>s.player.current); 

    // Efecto para cargar y reproducir la nueva canción cuando 'current' cambia [cite: 429]
    useEffect(()=>{
        if (audioRef.current && current?.audio_path){ 
            audioRef.current.src = current.audio_path; 
            audioRef.current.play().catch(()=>{}); 
        }
    },[current]);

    return <audio ref={audioRef} controls />; 
}