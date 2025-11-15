import { Navigate } from 'react-router-dom'; 
import { getSession } from '../auth'; 

export default function PrivateRoute({ children }){ 
    const token = getSession(); 
    // Si no hay token, redirige al login [cite: 204]
    if (!token) return <Navigate to="/login" replace />;
    return children;
}