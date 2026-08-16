const { createRoom, joinRoom, removePlayer, getRoomByPlayerId, startGame } = require('../state');

function sanitizeRoom(room) {
  if (!room) return null;
  return {
    code: room.code,
    phase: room.phase,
    hostId: room.hostId,
    maxPlayers: room.maxPlayers,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      isHost: p.isHost,
      score: p.score,
      avatarColor: p.avatarColor
    }))
  };
}

function registerRoomHandlers(io, socket) {
  socket.on('room:create', ({ playerName }) => {
    const room = createRoom(socket.id, playerName);
    socket.join(room.code);
    io.to(room.code).emit('room:updated', sanitizeRoom(room));
  });

  socket.on('room:join', ({ roomCode, playerName }) => {
    if (!roomCode || !playerName) {
      return socket.emit('room:error', { message: 'Missing room code or player name' });
    }
    
    const result = joinRoom(roomCode, socket.id, playerName);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }
    
    socket.join(result.room.code);
    io.to(result.room.code).emit('room:updated', sanitizeRoom(result.room));
  });

  socket.on('room:leave', () => {
    handleDisconnect(io, socket);
  });

  socket.on('room:start', ({ roomCode }) => {
    const result = startGame(roomCode, socket.id);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }
    
    io.to(result.room.code).emit('room:updated', sanitizeRoom(result.room));
  });

  socket.on('disconnect', () => {
    handleDisconnect(io, socket);
  });
}

function handleDisconnect(io, socket) {
  const room = getRoomByPlayerId(socket.id);
  if (room) {
    removePlayer(room.code, socket.id);
    socket.leave(room.code);
    socket.emit('room:left'); // Emitted in case of explicit leave
    
    if (room.players && room.players.length > 0) {
      io.to(room.code).emit('room:updated', sanitizeRoom(room));
    }
  }
}

module.exports = { registerRoomHandlers };
