// src/features/battle/websocket/matchSocket.js

import { io } from 'socket.io-client';
import { store } from '@/app/store';
import { 
  setQueueStatus, 
  setMatchFound,
  setChallengeReceived 
} from '../store/matchmakingSlice';

class MatchSocket {
  constructor() {
    this.socket = null;
    this.isConnecting = false;
    this.reconnectAttempts = 0;
  }

  connect() {
    const token = localStorage.getItem('token');
    const WS_URL = import.meta.env.VITE_MATCHMAKING_WS_URL || 'http://localhost:5008';
    
    if (this.socket?.connected) {
      console.log('🔌 Already connected to matchmaking');
      return this.socket;
    }

    if (this.isConnecting) {
      console.log('⏳ Already connecting...');
      return this.socket;
    }

    this.isConnecting = true;
    
    this.socket = io(WS_URL, {
      auth: { token },
      path: '/matchmaking',
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      timeout: 10000,
      transports: ['websocket', 'polling']
    });

    this.setupListeners();
    return this.socket;
  }

  setupListeners() {
    this.socket.on('connect', () => {
      console.log('✅ Matchmaking socket connected');
      this.isConnecting = false;
      this.reconnectAttempts = 0;
    });

    this.socket.on('queue_status', (status) => {
      console.log('📊 Queue status:', status);
      store.dispatch(setQueueStatus(status));
    });

    this.socket.on('match_found', (battleData) => {
      console.log('🎯 Match found!', battleData);
      store.dispatch(setMatchFound(battleData));
    });

    this.socket.on('challenge_received', (challenge) => {
      console.log('📨 Challenge received:', challenge);
      store.dispatch(setChallengeReceived(challenge));
    });

    this.socket.on('challenge_accepted', (data) => {
      console.log('✅ Challenge accepted:', data);
      store.dispatch(setMatchFound(data));
    });

    this.socket.on('challenge_declined', (data) => {
      console.log('❌ Challenge declined:', data.message);
      // You can show a toast notification here
    });

    this.socket.on('queue_timeout', () => {
      console.log('⏰ Queue timeout');
      store.dispatch(setQueueStatus({ 
        status: 'timeout', 
        message: 'No opponent found. Please try again.' 
      }));
    });

    this.socket.on('disconnect', (reason) => {
      console.log('❌ Matchmaking socket disconnected:', reason);
      this.isConnecting = false;
      
      if (reason === 'io server disconnect') {
        // Server disconnected us, try to reconnect
        setTimeout(() => this.reconnect(), 2000);
      }
    });

    this.socket.on('reconnect_attempt', (attempt) => {
      this.reconnectAttempts = attempt;
      console.log(`🔄 Reconnection attempt ${attempt}`);
    });

    this.socket.on('reconnect_failed', () => {
      console.error('❌ Failed to reconnect to matchmaking');
      store.dispatch(setQueueStatus({ 
        status: 'error', 
        message: 'Connection lost. Please refresh.' 
      }));
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ Matchmaking socket error:', error.message);
      this.isConnecting = false;
    });
  }

  reconnect() {
    if (this.socket && !this.socket.connected) {
      console.log('🔄 Attempting to reconnect...');
      this.socket.connect();
    }
  }

  joinQueue(preferences) {
    if (this.socket?.connected) {
      console.log('🎮 Joining queue with preferences:', preferences);
      this.socket.emit('join_queue', preferences);
    } else {
      console.warn('⚠️ Cannot join queue - socket not connected');
    }
  }

  leaveQueue() {
    if (this.socket?.connected) {
      console.log('🚪 Leaving queue');
      this.socket.emit('leave_queue');
    } else {
      console.warn('⚠️ Cannot leave queue - socket not connected');
    }
  }

  acceptChallenge(challengeId) {
    if (this.socket?.connected) {
      console.log('✅ Accepting challenge:', challengeId);
      this.socket.emit('accept_challenge', { challengeId });
    } else {
      console.warn('⚠️ Cannot accept challenge - socket not connected');
    }
  }

  declineChallenge(challengeId) {
    if (this.socket?.connected) {
      console.log('❌ Declining challenge:', challengeId);
      this.socket.emit('decline_challenge', { challengeId });
    } else {
      console.warn('⚠️ Cannot decline challenge - socket not connected');
    }
  }

  getQueueStatus() {
    if (this.socket?.connected) {
      this.socket.emit('get_queue_status');
    }
  }

  disconnect() {
    if (this.socket) {
      console.log('🔌 Disconnecting matchmaking socket');
      this.socket.disconnect();
      this.socket = null;
      this.isConnecting = false;
    }
  }

  isConnected() {
    return this.socket?.connected || false;
  }
}

export const matchSocket = new MatchSocket();