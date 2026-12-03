// src/features/battle/websocket/battleSocket.js

import { io } from 'socket.io-client';
import { store } from '@/app/store';
import { 
  updateOpponentCode, 
  setBattleStatus, 
  updateTimer,
  addChatMessage,
  setSubmissionResult,
  setBattle
} from '../store/battleSlice';

class BattleSocket {
  constructor() {
    this.socket = null;
    this.roomId = null;
  }

  connect(battleId) {
    const token = localStorage.getItem('token');
    const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:5003';
    
    this.roomId = battleId;
    this.socket = io(WS_URL, {
      auth: { token },
      query: { battleId }
    });

    this.setupListeners();
    return this.socket;
  }

  setupListeners() {
    this.socket.on('connect', () => {
      console.log('✅ Battle socket connected');
      this.socket.emit('join_battle', { battleId: this.roomId });
    });

    this.socket.on('battle_data', (battleData) => {
      store.dispatch(setBattle(battleData));
    });

    this.socket.on('opponent_code_update', (data) => {
      store.dispatch(updateOpponentCode({
        code: data.code,
        language: data.language,
        progress: data.progress
      }));
    });

    this.socket.on('opponent_submitted', (data) => {
      store.dispatch(setBattleStatus('opponent_submitted'));
    });

    this.socket.on('battle_ended', (data) => {
      store.dispatch(setBattleStatus('ended'));
    });

    this.socket.on('chat_message', (message) => {
      store.dispatch(addChatMessage(message));
    });

    this.socket.on('disconnect', () => {
      console.log('❌ Battle socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Battle socket error:', error.message);
    });
  }

  emitCodeChange(code, language, progress) {
    if (this.socket?.connected) {
      this.socket.emit('code_change', {
        battleId: this.roomId,
        code,
        language,
        progress,
        timestamp: Date.now()
      });
    }
  }

  submitSolution(code, language) {
    if (this.socket?.connected) {
      this.socket.emit('submit_solution', {
        battleId: this.roomId,
        code,
        language
      });
    }
  }

  sendMessage(message) {
    if (this.socket?.connected) {
      this.socket.emit('chat_message', {
        battleId: this.roomId,
        message,
        timestamp: Date.now()
      });
    }
  }

  leaveBattle() {
    if (this.socket) {
      this.socket.emit('leave_battle', { battleId: this.roomId });
      this.socket.disconnect();
      this.socket = null;
      this.roomId = null;
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.roomId = null;
    }
  }
}

export const battleSocket = new BattleSocket();