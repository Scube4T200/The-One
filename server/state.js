const PHASES = { LOBBY: 'LOBBY', QUESTION: 'QUESTION', VOTING: 'VOTING', RESULT: 'RESULT' };
const AVATAR_COLORS = ['#F59E0B', '#EF4444', '#3B82F6', '#10B981', '#8B5CF6', '#EC4899', '#F97316', '#06B6D4'];

const rooms = new Map();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Exclude I and O
  let code;
  do {
    code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  } while (rooms.has(code));
  return code;
}

function createRoom(hostId, hostName) {
  const code = generateRoomCode();
  const room = {
    code,
    phase: PHASES.LOBBY,
    hostId,
    maxPlayers: 8,
    players: [
      {
        id: hostId,
        name: hostName,
        isHost: true,
        score: 0,
        avatarColor: AVATAR_COLORS[0]
      }
    ]
  };
  rooms.set(code, room);
  return room;
}

function joinRoom(code, playerId, playerName) {
  const upperCode = code.toUpperCase();
  const room = rooms.get(upperCode);
  
  if (!room) {
    return { error: 'Room not found' };
  }
  if (room.phase !== PHASES.LOBBY) {
    return { error: 'Game has already started' };
  }
  if (room.players.length >= room.maxPlayers) {
    return { error: 'Room is full' };
  }
  if (room.players.some(p => p.id === playerId)) {
    return { error: 'Player already in room' };
  }

  // Assign next available color
  const usedColors = room.players.map(p => p.avatarColor);
  const availableColors = AVATAR_COLORS.filter(c => !usedColors.includes(c));
  const avatarColor = availableColors.length > 0 ? availableColors[0] : AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

  const player = {
    id: playerId,
    name: playerName,
    isHost: false,
    score: 0,
    avatarColor
  };
  
  room.players.push(player);
  return { room };
}

function removePlayer(roomCode, playerId) {
  const room = rooms.get(roomCode);
  if (!room) return;

  const playerIndex = room.players.findIndex(p => p.id === playerId);
  if (playerIndex !== -1) {
    room.players.splice(playerIndex, 1);
    
    if (room.players.length === 0) {
      rooms.delete(roomCode);
    } else if (room.hostId === playerId) {
      // Reassign host
      room.players[0].isHost = true;
      room.hostId = room.players[0].id;
    }
  }
}

function getRoom(code) {
  return rooms.get(code ? code.toUpperCase() : '');
}

function getRoomByPlayerId(playerId) {
  for (const [, room] of rooms.entries()) {
    if (room.players.some(p => p.id === playerId)) {
      return room;
    }
  }
  return null;
}

function startGame(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room) {
    return { error: 'Room not found' };
  }
  if (room.hostId !== playerId) {
    return { error: 'Only the host can start the game' };
  }
  if (room.players.length < 2) {
    return { error: 'Need at least 2 players to start' };
  }
  if (room.phase !== PHASES.LOBBY) {
    return { error: 'Game already started' };
  }

  room.phase = PHASES.QUESTION;
  return { room };
}

module.exports = {
  PHASES,
  AVATAR_COLORS,
  rooms,
  generateRoomCode,
  createRoom,
  joinRoom,
  removePlayer,
  getRoom,
  getRoomByPlayerId,
  startGame
};
