import Cookies from 'js-cookie'; 

export const saveSession = (token) => { 
    // Guarda el token en una cookie llamada 'session' [cite: 50]
    Cookies.set('session', token, { sameSite:'Lax' });
}

export const clearSession = () => Cookies.remove('session'); 

export const getSession   = () => Cookies.get('session'); 