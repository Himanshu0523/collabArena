import { io } from 'socket.io-client';
import { store } from '@/app/store';

class NotificationSocket {
  constructor() {
    this.socket = null;
  }

  connect() {
    const token = localStorage.getItem('token');
    const WS_URL = import.meta.env.VITE_NOTIFICATION_WS_URL || 'http://localhost:5010';
    
    this.socket = io(WS_URL, {
      auth: { token },
      path: '/notifications'
    });

    this.socket.on('connect', () => {
      console.log('✅ Notification socket connected');
    });

    this.socket.on('notification', (notification) => {
      // Handle incoming notification
      console.log('📬 New notification:', notification);
      // You can dispatch to a notification store if you have one
    });

    this.socket.on('disconnect', () => {
      console.log('❌ Notification socket disconnected');
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const notificationSocket = new NotificationSocket();