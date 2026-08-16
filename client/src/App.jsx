import { useState, useEffect, useCallback } from 'react';
import { useSocket } from './context/SocketContext.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import LobbyScreen from './screens/LobbyScreen.jsx';

export default function App() {
  const { socket, isConnected } = useSocket();
  const [screen, setScreen] = useState('home');
  const [roomData, setRoomData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!socket) return;

    const onRoomUpdated = (room) => {
      setRoomData(room);
      setScreen('lobby');
      setError(null);
    };

    const onRoomLeft = () => {
      setRoomData(null);
      setScreen('home');
    };

    const onRoomError = ({ message }) => {
      setError(message);
      setTimeout(() => setError(null), 4000);
    };

    socket.on('room:updated', onRoomUpdated);
    socket.on('room:left', onRoomLeft);
    socket.on('room:error', onRoomError);

    return () => {
      socket.off('room:updated', onRoomUpdated);
      socket.off('room:left', onRoomLeft);
      socket.off('room:error', onRoomError);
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

  const handleLeaveRoom = useCallback(() => {
    if (!socket || !isConnected) return;
    socket.emit('room:leave');
  }, [socket, isConnected]);

  const handleStartGame = useCallback(() => {
    if (!socket || !isConnected || !roomData) return;
    socket.emit('room:start', { roomCode: roomData.code });
  }, [socket, isConnected, roomData]);

  return (
    <div className="bg-game min-h-screen flex flex-col">
      {/* Connection status indicator */}
      {!isConnected && (
        <div className="fixed top-0 left-0 right-0 bg-danger/90 text-white text-center py-2 text-sm font-medium z-50">
          Connecting to server...
        </div>
      )}

      {/* Error toast */}
      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-danger/90 backdrop-blur-sm text-white px-6 py-3 rounded-xl text-sm font-medium z-50 animate-slide-up shadow-lg">
          {error}
        </div>
      )}

      {/* Screens */}
      {screen === 'home' && (
        <HomeScreen
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          isConnected={isConnected}
        />
      )}
      {screen === 'lobby' && roomData && (
        <LobbyScreen
          room={roomData}
          playerId={socket?.id}
          onLeave={handleLeaveRoom}
          onStartGame={handleStartGame}
        />
      )}
    </div>
  );
}
