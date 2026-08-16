import { useState } from 'react';

export default function HomeScreen({ onCreateRoom, onJoinRoom, isConnected }) {
  const [createName, setCreateName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [joinName, setJoinName] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (createName.trim()) onCreateRoom(createName.trim());
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if (joinCode.trim().length === 4 && joinName.trim()) {
      onJoinRoom(joinCode.trim(), joinName.trim());
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="glass-card p-8 sm:p-10 w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-text-primary">
            THE <span className="text-accent">ONE</span>
          </h1>
          <p className="text-text-secondary mt-2 text-sm tracking-wide">
            Who among you is... the one?
          </p>
        </div>

        {/* Create Game */}
        <form onSubmit={handleCreate} className="space-y-3">
          <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
            Create a new game
          </label>
          <input
            id="create-name-input"
            type="text"
            placeholder="Your name"
            value={createName}
            onChange={(e) => setCreateName(e.target.value)}
            maxLength={16}
            className="w-full bg-surface-lighter text-text-primary placeholder-text-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 border border-border transition-all"
          />
          <button
            id="create-room-btn"
            type="submit"
            disabled={!createName.trim() || !isConnected}
            className="w-full bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-surface font-bold rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Create Room
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-border"></div>
          <span className="text-text-muted text-xs font-medium uppercase tracking-widest">or</span>
          <div className="flex-1 h-px bg-border"></div>
        </div>

        {/* Join Game */}
        <form onSubmit={handleJoin} className="space-y-3">
          <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
            Join a game
          </label>
          <input
            id="join-code-input"
            type="text"
            placeholder="ROOM CODE"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            maxLength={4}
            className="w-full bg-surface-lighter text-text-primary placeholder-text-muted rounded-xl px-4 py-3 text-sm text-center font-mono tracking-[0.3em] uppercase focus:outline-none focus:ring-2 focus:ring-accent/50 border border-border transition-all"
          />
          <input
            id="join-name-input"
            type="text"
            placeholder="Your name"
            value={joinName}
            onChange={(e) => setJoinName(e.target.value)}
            maxLength={16}
            className="w-full bg-surface-lighter text-text-primary placeholder-text-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 border border-border transition-all"
          />
          <button
            id="join-room-btn"
            type="submit"
            disabled={joinCode.trim().length !== 4 || !joinName.trim() || !isConnected}
            className="w-full bg-surface-lighter hover:bg-surface-light border border-border disabled:opacity-40 disabled:cursor-not-allowed text-text-primary font-bold rounded-xl px-4 py-3 text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Join Room
          </button>
        </form>
      </div>
    </div>
  );
}
