import { io } from 'socket.io-client';

export const socket = io('http://localhost:3001');

export function broadcastEvent(eventType, data) {
  // Real implementation: socket.emit(eventType, data);
  console.log('Broadcasting:', eventType, data);
}

export function onEvent(eventType, callback) {
  // Real implementation: socket.on(eventType, callback);
  console.log(`Subscribed to: ${eventType}`);
}
