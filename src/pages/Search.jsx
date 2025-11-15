import { useDispatch, useSelector } from 'react-redux'; 
import { useState } from 'react'; 
import { searchSongs, searchArtists, fetchArtistAlbums, fetchAlbumSongs } from '../store/searchSlice';
import { addSong } from '../store/librarySlice'; 
import { play } from '../store/playerSlice'; 

export default function Search(){ 
    const [q,setQ]=useState(''); 
    const d = useDispatch(); 
    const { songs, artists, albumsByArtist, songsByAlbum } = useSelector(s=>s.search); 

    return (
        <div style={{maxWidth:900,margin:'24px auto'}}>
            <h2>Buscar</h2> 
            <div style={{display:'flex',gap:8}}> 
                <input placeholder="Buscar canción o artista..." value={q} onChange={e=>setQ(e.target.value)}/> 
                <button onClick={()=>d(searchSongs(q))}>Buscar canción</button> 
                <button onClick={()=>d(searchArtists(q))}>Buscar artista</button> 
            </div>

            <h3>Resultados: Canciones</h3> 
            <ul>
                {songs.map(s=>( 
                    <li key={s.id} style={{display:'flex',gap:8,alignItems:'center'}}> 
                        <span>{s.title} — {s.artist?.name} {s.album ? `(${s.album.title})` : ''}</span> 
                        <button onClick={()=>d(addSong(s.id))}>Añadir</button> 
                        <button onClick={()=>d(play(s))}>Reproducir</button> 
                    </li>
                ))}
            </ul>

            <h3>Resultados: Artistas</h3> 
            <ul>
                {artists.map(a=>( 
                    <li key={a.id}>
                        <b>{a.name}</b> [cite: 398]
                        <button onClick={()=>d(fetchArtistAlbums(a.id))}>Ver álbumes</button> 
                        <ul>
                            {(albumsByArtist[a.id]||[]).map(al=>( 
                                <li key={al.id}>
                                    {al.title} {al.year?`(${al.year})`:''} 
                                    <button onClick={()=>d(fetchAlbumSongs(al.id))}>Ver canciones</button> 
                                    <ul>
                                        {(songsByAlbum[al.id]||[]).map(s=>( 
                                            <li key={s.id} style={{display:'flex',gap:8,alignItems:'center'}}> 
                                                <span>{s.title}</span> 
                                                <button onClick={()=>d(addSong(s.id))}>Añadir</button>
                                                <button onClick={()=>d(play(s))}>Reproducir</button> 
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    );
}