import { useState } from 'react';
import api from '../api';
import { saveSession } from '../auth';
import { useNavigate } from 'react-router-dom';

export default function Login(){
    const [form,setForm]=useState({username:'',password:''});
    const [err,setErr]=useState('');
    const [showPassword, setShowPassword] = useState(false); // NUEVO ESTADO
    const nav=useNavigate();

    const submit=async(e)=>{
        e.preventDefault(); setErr('');
        try{
            const { data } = await api.post('/login', form);
            saveSession(data.token);
            const role = data?.user?.role || 'user';
            if (role==='artist') nav('/artist');
            else if (role==='admin') nav('/dashboard');
            else nav('/dashboard');
        }catch(e){ setErr('Usuario o contraseña inválidos'); }
    };

    return(
        <div className="content-container" style={{maxWidth:420}}>
            <h2>Login</h2>
            <form onSubmit={submit}>
                <label>Usuario</label>
                <input value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/>
                
                <label>Contraseña</label>
                {/* Contenedor para el campo de contraseña y el botón */}
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                    <input 
                        // CAMBIA DINÁMICAMENTE EL TIPO DEL INPUT
                        type={showPassword ? "text" : "password"} 
                        value={form.password} 
                        onChange={e=>setForm({...form,password:e.target.value})}
                        // Estilo para que el input ocupe el espacio sin el botón
                        style={{flexGrow: 1, margin: 0, borderBottom: '2px solid var(--highlight-color)'}} 
                    />
                    {/* Botón para alternar la visibilidad */}
                    <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                            padding: '10px', 
                            marginTop: '0', 
                            fontSize: '0.8em',
                            width: 'auto', // Asegura que el botón no sea 100% de ancho
                            backgroundColor: showPassword ? '#ff4d4f' : 'var(--primary-color)'
                        }}
                    >
                        {showPassword ? 'Ocultar' : 'Mostrar'}
                    </button>
                </div>
                
                <button type="submit">Entrar</button>
            </form>
            {err && <p style={{color:'crimson'}}>{err}</p>}
        </div>
    );
}