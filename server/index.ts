import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer } from 'http';

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

interface Player {
  id: string;
  ws: WebSocket;
  name: string;
  balance: number;
}

interface GameRoom {
  id: string;
  players: Player[];
  stake: number;
  maxPlayers: number;
  gameState: any;
}

const rooms = new Map<string, GameRoom>();
const players = new Map<WebSocket, Player>();

wss.on('connection', (ws: WebSocket) => {
  console.log('New connection');

  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message.toString());
      handleMessage(ws, data);
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });

  ws.on('close', () => {
    const player = players.get(ws);
    if (player) {
      console.log(`Player ${player.name} disconnected`);
      players.delete(ws);
    }
  });
});

function handleMessage(ws: WebSocket, data: any) {
  switch (data.type) {
    case 'join':
      handleJoin(ws, data);
      break;
    case 'create_room':
      handleCreateRoom(ws, data);
      break;
    case 'join_room':
      handleJoinRoom(ws, data);
      break;
    case 'game_action':
      handleGameAction(ws, data);
      break;
  }
}

function handleJoin(ws: WebSocket, data: any) {
  const player: Player = {
    id: Math.random().toString(36).substring(7),
    ws,
    name: data.name || 'Игрок',
    balance: data.balance || 10000
  };
  
  players.set(ws, player);
  
  ws.send(JSON.stringify({
    type: 'joined',
    playerId: player.id,
    balance: player.balance
  }));
}

function handleCreateRoom(ws: WebSocket, data: any) {
  const player = players.get(ws);
  if (!player) return;

  const roomId = Math.random().toString(36).substring(7);
  const room: GameRoom = {
    id: roomId,
    players: [player],
    stake: data.stake || 100,
    maxPlayers: data.maxPlayers || 2,
    gameState: null
  };

  rooms.set(roomId, room);

  ws.send(JSON.stringify({
    type: 'room_created',
    roomId,
    room
  }));
}

function handleJoinRoom(ws: WebSocket, data: any) {
  const player = players.get(ws);
  if (!player) return;

  const room = rooms.get(data.roomId);
  if (!room) {
    ws.send(JSON.stringify({ type: 'error', message: 'Room not found' }));
    return;
  }

  if (room.players.length >= room.maxPlayers) {
    ws.send(JSON.stringify({ type: 'error', message: 'Room is full' }));
    return;
  }

  room.players.push(player);

  room.players.forEach(p => {
    p.ws.send(JSON.stringify({
      type: 'player_joined',
      room,
      players: room.players.map(pl => ({ id: pl.id, name: pl.name }))
    }));
  });

  if (room.players.length === room.maxPlayers) {
    startGame(room);
  }
}

function handleGameAction(ws: WebSocket, data: any) {
  console.log('Game action:', data);
}

function startGame(room: GameRoom) {
  room.players.forEach(p => {
    p.ws.send(JSON.stringify({
      type: 'game_start',
      roomId: room.id
    }));
  });
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`WebSocket server running on port ${PORT}`);
});
