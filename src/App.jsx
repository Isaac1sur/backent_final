import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register'; 
import Login from './pages/Login'; 
import Dashboard from './pages/Dashboard'; 
import Artist from './pages/Artist'; 
import Search from './pages/Search'; 
import PrivateRoute from './components/PrivateRoute'; 
import { clearSession, getSession } from './auth'; 

export default function App(){ 
    const isAuth = !!getSession(); 

    return (
        <BrowserRouter> [cite: 178]
            <nav> 
                <Link to="/search">Buscar</Link> 
                {!isAuth && <Link to="/register">Registro</Link>} 
                {!isAuth && <Link to="/login">Login</Link>} 
                {isAuth && <Link to="/dashboard">Dashboard</Link>} 
                {isAuth && <Link to="/artist">Artista</Link>} 
                {isAuth && <button onClick={()=>{clearSession(); location.href='/login';}}>Salir</button>} 
            </nav>
            <Routes> 
                <Route path="/" element={<Navigate to="/search" />} /> 
                <Route path="/register" element={<Register/>} /> 
                <Route path="/login" element={<Login/>} /> 
                {/* Rutas Protegidas por PrivateRoute */}
                <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} /> 
                <Route path="/artist" element={<PrivateRoute><Artist/></PrivateRoute>} /> 
                <Route path="/search" element={<Search/>} /> 
                <Route path="*" element={<h3>404</h3>} /> 
            </Routes>
        </BrowserRouter> 
    );
}