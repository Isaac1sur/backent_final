import { useState } from 'react'; 
import api from '../api'; 

export default function Register(){ 
    const [form,setForm]=useState({username:'',password:'',name:'',email:'',role:'user'}); 
    const [msg,setMsg]=useState(''); 

    const submit=async(e)=>{ 
        e.preventDefault(); setMsg(''); 
        try{
            const {data}=await api.post('/register',form); 
            setMsg('✅ Registrado: '+data.user.username); 
        }catch(err){ setMsg('❌ '+(err.response?.data?.error||'Error')); } 
    };

    return(
        <div style={{maxWidth:420,margin:'24px auto'}}>
            <h2>Crear usuario</h2> 
            <form onSubmit={submit}> 
                <label>Usuario *</label> 
                <input required value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/> 
                <label>Contraseña *</label> 
                <input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/> 
                <label>Nombre (opcional)</label> 
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/> 
                <label>Email (opcional)</label> 
                <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/> 
                <label>Rol</label> 
                <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}> 
                    <option value="user">user</option>
                    <option value="artist">artist</option> 
                    <option value="admin">admin</option> 
                </select>
                <button type="submit" style={{marginTop:12}}>Registrar</button> 
            </form>
            {msg && <p>{msg}</p>} 
        </div>
    );
}