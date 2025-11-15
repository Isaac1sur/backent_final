import { useState } from 'react'; 
import api from '../api'; 

export default function Artist(){ 
    const [form,setForm]=useState({title:'',genre:'',album_id:''}); 
    const [file,setFile]=useState(null); 
    const [msg,setMsg]=useState(''); 
    const [mine,setMine]=useState([]);

    const loadMine = async ()=> { 
        const { data } = await api.get('/search/songs', { params:{ q:'' }}); 
        // Filtrado demo, idealmente usar un endpoint específico [cite: 318]
        setMine(data.filter(x=>x.artist));
    };

    const submit=async(e)=>{ 
        e.preventDefault(); setMsg(''); 
        try{
            const fd=new FormData(); 
            fd.append('title',form.title); 
            if (form.genre) fd.append('genre',form.genre); 
            if (form.album_id) fd.append('album_id',form.album_id); 
            fd.append('file', file); 
            // Envío con formato multipart/form-data [cite: 328]
            await api.post('/artist/songs', fd, { headers:{ 'Content-Type':'multipart/form-data' }});
            setMsg('✅ Canción subida'); 
            setForm({title:'',genre:'',album_id:''}); setFile(null); 
            loadMine(); 
        }catch(err){ setMsg('❌ '+(err.response?.data?.error||'Error subiendo')); } 
    };

    const del = async(id)=>{ 
        await api.delete(`/artist/songs/${id}`); 
        loadMine(); 
    };

    return(
        <div>
            <h2>Panel de artista</h2>
            <form onSubmit={submit}> 
                <label>Título *</label> 
                <input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/> 
                <label>Género</label> 
                <input value={form.genre} onChange={e=>setForm({...form,genre:e.target.value})}/> 
                <label>Álbum (id opcional)</label> 
                <input value={form.album_id} onChange={e=>setForm({...form,album_id:e.target.value})}/> 
                <label>Archivo MP3 *</label> 
                <input type="file" accept=".mp3,audio/mpeg" onChange={e=>setFile(e.target.files?.[0]||null)} required/> 
                <button type="submit" style={{marginTop:12}}>Subir</button> 
            </form>
            {msg && <p>{msg}</p>} 
            <hr/> 
            <button onClick={loadMine}>Cargar mis canciones</button> 
            <ul>
                {mine.map(s=>( 
                    <li key={s.id}>
                        {s.title} — {s.artist?.name} 
                        <button onClick={()=>del(s.id)}>Eliminar</button> 
                    </li>
                ))}
            </ul>
        </div>
    );
}