import { useState, useEffect, useCallback } from 'react';
import { useSocket } from './context/SocketContext.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import LobbyScreen from './screens/LobbyScreen.jsx';
import QuestionScreen from './screens/QuestionScreen.jsx';
import VotingScreen from './screens/VotingScreen.jsx';
import ResultScreen from './screens/ResultScreen.jsx';
import GameOverScreen from './screens/GameOverScreen.jsx';

export default function App() {
  const { socket, isConnected } = useSocket();
  const [roomData, setRoomData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!socket) return;

    const onRoomUpdated = (room) => {
      setRoomData(room);
      setError(null);
    };

    const onRoomLeft = () => {
      setRoomData(null);
    };

    const onRoomError = ({ message }) => {
      setError(message);
      setTimeout(() => setError(null), 4500);
    };

    const onSettingsUpdated = (settings) => {
      setRoomData((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          settings,
          totalRounds: settings?.totalRounds || prev.totalRounds
        };
      });
    };

    socket.on('room:updated', onRoomUpdated);
    socket.on('room:left', onRoomLeft);
    socket.on('room:error', onRoomError);
    socket.on('settings_updated', onSettingsUpdated);

    return () => {
      socket.off('room:updated', onRoomUpdated);
      socket.off('room:left', onRoomLeft);
      socket.off('room:error', onRoomError);
      socket.off('settings_updated', onSettingsUpdated);
    };
  }, [socket]);

  const handleCreateRoom = useCallback((playerName) => {
    if (!socket || !isConnected) return;
    socket.emit('room:create', { playerName });
  }, [socket, isConnected]);

  const handleJoinRoom = useCallback((roomCode, playerName) => {
    if (!socket || !isConnected) return;
    socket.emit('room:join', { roomCode: roomCode.toUpperCase(), playerName });
  }, [socket, isConnected]);

  const handleUpdateSettings = useCallback((settings) => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('room:update_settings', {
      roomCode: roomData.code,
      settings
    });
    socket.emit('update_settings', {
      roomCode: roomData.code,
      settings
    });
  }, [socket, isConnected, roomData]);

  const handleLeaveRoom = useCallback(() => {
    if (!socket || !isConnected) return;
    socket.emit('room:leave');
    setRoomData(null);
  }, [socket, isConnected]);

  const handleStartGame = useCallback(() => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('room:start', { roomCode: roomData.code });
  }, [socket, isConnected, roomData]);

  const handleSubmitQuestion = useCallback((questionText, trait) => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('game:submit_question', {
      roomCode: roomData.code,
      questionText,
      trait
    });
  }, [socket, isConnected, roomData]);

  const handleSubmitVote = useCallback((targetPlayerId) => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('game:submit_vote', {
      roomCode: roomData.code,
      targetPlayerId
    });
  }, [socket, isConnected, roomData]);

  const handleNextRound = useCallback(() => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('game:next_round', {
      roomCode: roomData.code
    });
  }, [socket, isConnected, roomData]);

  const handlePlayAgain = useCallback(() => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('game:play_again', {
      roomCode: roomData.code
    });
  }, [socket, isConnected, roomData]);

  return (
    <div className="bg-[#0b1326] min-h-screen text-[#dae2fd] flex flex-col font-sans">
      {/* Connection status indicator */}
      {!isConnected && (
        <div className="fixed top-0 left-0 right-0 bg-[#93000a] text-white text-center py-2 text-xs font-mono font-bold z-50 shadow-md">
          ⚠️ Connecting to server...
        </div>
      )}

      {/* Error toast banner */}
      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-[#93000a] text-white px-6 py-3 rounded-xl text-xs font-mono font-bold z-50 animate-scale-up shadow-2xl border-2 border-[#ffb4ab]">
          {error}
        </div>
      )}

      {/* Screens Routing based on Room Phase */}
      {!roomData && (
        <HomeScreen
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          isConnected={isConnected}
        />
      )}

      {roomData && roomData.phase === 'LOBBY' && (
        <LobbyScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onStartGame={handleStartGame}
          onUpdateSettings={handleUpdateSettings}
        />
      )}

      {roomData && roomData.phase === 'QUESTION' && (
        <QuestionScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onSubmitQuestion={handleSubmitQuestion}
        />
      )}

      {roomData && roomData.phase === 'VOTING' && (
        <VotingScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onSubmitVote={handleSubmitVote}
        />
      )}

      {roomData && roomData.phase === 'RESULT' && (
        <ResultScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onNextRound={handleNextRound}
        />
      )}

      {roomData && roomData.phase === 'GAMEOVER' && (
        <GameOverScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </div>
  );
}
