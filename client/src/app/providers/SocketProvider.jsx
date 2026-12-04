import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';

import { SocketContext } from './SocketContext';

export default function SocketProvider({ children }) {
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) return;

    const socket = io(import.meta.env.VITE_WS_URL || window.location.origin, {
      auth: { token }
    });

    socket.on('connect', () => console.log('Socket connected'));

    return () => socket.disconnect();
  }, [token]);

  return (
    <SocketContext.Provider value={null}>
      {children}
    </SocketContext.Provider>
  );
}