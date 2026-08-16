const PHASES = {
  LOBBY: 'LOBBY',
  QUESTION: 'QUESTION',
  VOTING: 'VOTING',
  RESULT: 'RESULT',
  GAMEOVER: 'GAMEOVER'
};

const AVATAR_COLORS = ['#FF0055', '#00FFCC', '#FFCC00', '#bd00ff', '#ec4899', '#f97316', '#3b82f6', '#10b981'];

const rooms = new Map();

function generateRoomCode() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Exclude ambiguous chars (0, 1, I, O)
  let code;
  do {
    code = '';
    for (let i = 0; i < 5; i++) {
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
    currentRound: 1,
    totalRounds: 3,
    settings: {
      votingTime: 30,
      totalRounds: 3
    },
    askerIndex: 0,
    askerId: null,
    currentQuestion: null,
    votes: {},
    roundResult: null,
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
    delete room.votes[playerId];
    
    if (room.players.length === 0) {
      rooms.delete(roomCode);
    } else {
      if (room.hostId === playerId) {
        room.players[0].isHost = true;
        room.hostId = room.players[0].id;
      }
      if (room.askerId === playerId && room.phase === PHASES.QUESTION) {
        room.askerIndex = room.askerIndex % room.players.length;
        room.askerId = room.players[room.askerIndex].id;
      }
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

function updateSettings(roomCode, playerId, newSettings) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.hostId !== playerId) return { error: 'Only the host can update game settings' };
  if (room.phase !== PHASES.LOBBY) return { error: 'Settings can only be changed in the lobby' };

  const validVotingTimes = [15, 30, 60];
  const validTotalRounds = [1, 3, 5];

  const votingTime = validVotingTimes.includes(Number(newSettings?.votingTime))
    ? Number(newSettings.votingTime)
    : (room.settings?.votingTime || 30);

  const totalRounds = validTotalRounds.includes(Number(newSettings?.totalRounds))
    ? Number(newSettings.totalRounds)
    : (room.settings?.totalRounds || 3);

  room.settings = { votingTime, totalRounds };
  room.totalRounds = totalRounds;

  return { room, settings: room.settings };
}

function startGame(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.hostId !== playerId) return { error: 'Only the host can start the game' };
  if (room.players.length < 2) return { error: 'Need at least 2 players to start' };
  if (room.phase !== PHASES.LOBBY && room.phase !== PHASES.GAMEOVER) {
    return { error: 'Game already in progress' };
  }

  // Reset scores and set rounds based on settings
  room.players.forEach(p => { p.score = 0; });
  room.currentRound = 1;
  room.totalRounds = room.settings?.totalRounds || 3;
  room.askerIndex = 0;
  room.askerId = room.players[0].id;
  room.currentQuestion = null;
  room.votes = {};
  room.roundResult = null;
  room.phase = PHASES.QUESTION;

  return { room };
}

function submitQuestion(roomCode, playerId, questionText, trait) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.phase !== PHASES.QUESTION) return { error: 'Not in question phase' };
  if (room.askerId !== playerId) return { error: 'Only the designated asker can submit a question' };
  if (!questionText || !questionText.trim()) return { error: 'Question cannot be empty' };

  const asker = room.players.find(p => p.id === playerId);
  room.currentQuestion = {
    text: questionText.trim(),
    trait: trait === 'NEGATIVE' ? 'NEGATIVE' : 'POSITIVE',
    askerId: playerId,
    askerName: asker ? asker.name : 'Asker'
  };

  room.votes = {};
  room.phase = PHASES.VOTING;

  return { room };
}

function submitVote(roomCode, voterId, targetPlayerId) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.phase !== PHASES.VOTING) return { error: 'Not in voting phase' };
  
  // If a target player was specified, validate it
  if (targetPlayerId) {
    if (voterId === targetPlayerId) return { error: 'Cannot vote for yourself' };
    if (!room.players.some(p => p.id === targetPlayerId)) return { error: 'Target player not in room' };
  }

  // Record the vote (targetPlayerId can be null if timed out/skipped)
  room.votes[voterId] = targetPlayerId || null;

  // Check if all connected players have voted or skipped
  const totalPlayers = room.players.length;
  const votesReceived = Object.keys(room.votes).length;

  if (votesReceived >= totalPlayers) {
    calculateRoundResult(room);
    room.phase = PHASES.RESULT;
  }

  return { room };
}

function calculateRoundResult(room) {
  const voteCounts = {};
  room.players.forEach(p => { voteCounts[p.id] = 0; });

  for (const voterId of Object.keys(room.votes)) {
    const targetId = room.votes[voterId];
    if (targetId && voteCounts[targetId] !== undefined) {
      voteCounts[targetId]++;
    }
  }

  const totalValidVotes = Object.values(voteCounts).reduce((sum, count) => sum + count, 0);
  let maxVotes = 0;
  for (const pId of Object.keys(voteCounts)) {
    if (voteCounts[pId] > maxVotes) {
      maxVotes = voteCounts[pId];
    }
  }

  const isPositive = room.currentQuestion.trait === 'POSITIVE';
  const pointDelta = isPositive ? 1000 : -1000;

  const winnerIds = [];
  if (maxVotes > 0) {
    room.players.forEach(p => {
      if (voteCounts[p.id] === maxVotes) {
        winnerIds.push(p.id);
        p.score = Math.max(0, p.score + pointDelta);
      }
    });
  }

  const breakdown = room.players.map(p => {
    const votes = voteCounts[p.id] || 0;
    const isWinner = winnerIds.includes(p.id);
    return {
      id: p.id,
      name: p.name,
      avatarColor: p.avatarColor,
      votes,
      percentage: totalValidVotes > 0 ? Math.round((votes / totalValidVotes) * 100) : 0,
      pointChange: isWinner ? pointDelta : 0,
      currentScore: p.score
    };
  }).sort((a, b) => b.votes - a.votes);

  room.roundResult = {
    question: room.currentQuestion.text,
    trait: room.currentQuestion.trait,
    askerName: room.currentQuestion.askerName,
    roundNumber: room.currentRound,
    winnerIds,
    breakdown
  };
}

function nextRound(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.hostId !== playerId) return { error: 'Only the host can advance rounds' };
  if (room.phase !== PHASES.RESULT) return { error: 'Not in result phase' };

  if (room.currentRound >= room.totalRounds) {
    room.phase = PHASES.GAMEOVER;
    return { room };
  }

  room.currentRound++;
  room.askerIndex = (room.askerIndex + 1) % room.players.length;
  room.askerId = room.players[room.askerIndex].id;
  room.currentQuestion = null;
  room.votes = {};
  room.roundResult = null;
  room.phase = PHASES.QUESTION;

  return { room };
}

function playAgain(roomCode, playerId) {
  const room = getRoom(roomCode);
  if (!room) return { error: 'Room not found' };
  if (room.hostId !== playerId) return { error: 'Only the host can restart' };

  room.players.forEach(p => { p.score = 0; });
  room.currentRound = 1;
  room.askerIndex = 0;
  room.askerId = null;
  room.currentQuestion = null;
  room.votes = {};
  room.roundResult = null;
  room.phase = PHASES.LOBBY;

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
  startGame,
  submitQuestion,
  submitVote,
  nextRound,
  playAgain,
  updateSettings
};
