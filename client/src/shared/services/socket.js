import { io } from 'socket.io-client';
import { env } from '@/app/config/env';


export const createSocket = (namespace = '') => {
    
    const token = localStorage.getItem('token');

    return io(`${env.socketUrl}/${namespace}` , {
        auth: { token },
        reconnection: true , 
        reconnectionAttempts: 5,
        reconnectionDelay: 1000
    });
};