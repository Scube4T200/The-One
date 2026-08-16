import { useState } from 'react';
import PlayerCard from '../components/PlayerCard.jsx';

export default function LobbyScreen({ room, playerId, onLeave, onStartGame }) {
  const [copied, setCopied] = useState(false);
  const isHost = room.hostId === playerId;
  const canStart = isHost && room.players.length >= 2 && room.phase === 'LOBBY';

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  if (room.phase !== 'LOBBY') {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="glass-card p-10 text-center">
          <div className="text-4xl mb-4">🎮</div>
          <h2 className="text-2xl font-bold text-text-primary">Game Started!</h2>
          <p className="text-text-secondary mt-2">The question phase will be implemented in Phase 3.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center p-4 sm:p-8">
      {/* Room Code Header */}
      <div className="text-center mt-8 mb-8">
        <p className="text-text-secondary text-xs font-semibold uppercase tracking-widest mb-2">
          Room Code
        </p>
        <button
          id="copy-room-code-btn"
          onClick={copyCode}
          className="font-mono text-5xl sm:text-6xl font-extrabold tracking-[0.25em] text-accent hover:text-accent-hover transition-colors cursor-pointer animate-pulse-subtle"
          title="Click to copy"
        >
          {room.code}
        </button>
        <p className="text-text-muted text-xs mt-2 transition-all">
          {copied ? '✓ Copied to clipboard!' : 'Click to copy'}
        </p>
      </div>

      {/* Player Count */}
      <div className="glass-card px-6 py-3 mb-8">
        <p className="text-text-secondary text-sm">
          <span className="text-text-primary font-semibold">{room.players.length}</span>
          <span className="text-text-muted"> / {room.maxPlayers}</span>
          {' '}players connected
        </p>
      </div>

      {/* Player Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-2xl mb-8">
        {room.players.map((player, index) => (
          <PlayerCard
            key={player.id}
            player={player}
            isCurrentUser={player.id === playerId}
            index={index}
          />
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xs">
        {canStart && (
          <button
            id="start-game-btn"
            onClick={onStartGame}
            className="w-full bg-accent hover:bg-accent-hover text-surface font-bold rounded-xl px-6 py-3.5 text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg shadow-accent/20"
          >
            Start Game
          </button>
        )}
        {isHost && room.players.length < 2 && (
          <p className="text-text-muted text-xs text-center">
            Need at least 2 players to start
          </p>
        )}
        <button
          id="leave-room-btn"
          onClick={onLeave}
          className="w-full bg-transparent hover:bg-danger/10 border border-danger/30 text-danger font-medium rounded-xl px-6 py-3 text-sm transition-all duration-200 cursor-pointer"
        >
          Leave Room
        </button>
      </div>
    </div>
  );
}
