const {
  createRoom,
  joinRoom,
  removePlayer,
  getRoomByPlayerId,
  startGame,
  submitQuestion,
  submitVote,
  nextRound,
  playAgain,
  updateSettings
} = require('../state');

function sanitizeRoom(room) {
  if (!room) return null;
  const asker = room.players.find(p => p.id === room.askerId);
  return {
    code: room.code,
    phase: room.phase,
    hostId: room.hostId,
    maxPlayers: room.maxPlayers,
    currentRound: room.currentRound,
    totalRounds: room.totalRounds || room.settings?.totalRounds || 3,
    settings: room.settings || {
      votingTime: 30,
      totalRounds: room.totalRounds || 3
    },
    askerId: room.askerId,
    askerName: asker ? asker.name : 'Asker',
    currentQuestion: room.currentQuestion,
    votesCount: Object.keys(room.votes || {}).length,
    voterIds: Object.keys(room.votes || {}),
    roundResult: room.roundResult,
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
  const handleUpdateSettings = ({ roomCode, settings }) => {
    const result = updateSettings(roomCode, socket.id, settings);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }

    const sanitized = sanitizeRoom(result.room);
    io.to(result.room.code).emit('room:updated', sanitized);
    io.to(result.room.code).emit('settings_updated', result.settings);
  };

  socket.on('room:update_settings', handleUpdateSettings);
  socket.on('update_settings', handleUpdateSettings);
  socket.on('room:create', ({ playerName }) => {
    if (!playerName || !playerName.trim()) {
      return socket.emit('room:error', { message: 'Please enter your name' });
    }
    const room = createRoom(socket.id, playerName.trim());
    socket.join(room.code);
    io.to(room.code).emit('room:updated', sanitizeRoom(room));
  });

  socket.on('room:join', ({ roomCode, playerName }) => {
    if (!roomCode || !playerName || !playerName.trim()) {
      return socket.emit('room:error', { message: 'Missing room code or player name' });
    }
    
    const result = joinRoom(roomCode.trim(), socket.id, playerName.trim());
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

  socket.on('game:submit_question', ({ roomCode, questionText, trait }) => {
    const result = submitQuestion(roomCode, socket.id, questionText, trait);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }

    io.to(result.room.code).emit('room:updated', sanitizeRoom(result.room));
  });

  socket.on('game:submit_vote', ({ roomCode, targetPlayerId }) => {
    const result = submitVote(roomCode, socket.id, targetPlayerId);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }

    io.to(result.room.code).emit('room:updated', sanitizeRoom(result.room));
  });

  socket.on('game:next_round', ({ roomCode }) => {
    const result = nextRound(roomCode, socket.id);
    if (result.error) {
      return socket.emit('room:error', { message: result.error });
    }

    io.to(result.room.code).emit('room:updated', sanitizeRoom(result.room));
  });

  socket.on('game:play_again', ({ roomCode }) => {
    const result = playAgain(roomCode, socket.id);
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
    socket.emit('room:left');
    
    if (room.players && room.players.length > 0) {
      io.to(room.code).emit('room:updated', sanitizeRoom(room));
    }
  }
}

module.exports = { registerRoomHandlers };
