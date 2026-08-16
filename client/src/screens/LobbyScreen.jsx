import { useState } from 'react';
import TopAppBar from '../components/TopAppBar.jsx';
import PlayerCard from '../components/PlayerCard.jsx';

export default function LobbyScreen({ room, playerId, onLeave, onStartGame }) {
  const [copied, setCopied] = useState(false);
  const isHost = room.hostId === playerId;
  const canStart = isHost && room.players.length >= 2;
  const codeChars = (room.code || 'ABCDE').split('');

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const emptySlotsCount = Math.max(0, Math.min(room.maxPlayers - room.players.length, 4));

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern">
      <TopAppBar onLeave={onLeave} roomCode={room.code} playerName={room.players.find(p => p.id === playerId)?.name} />

      <main className="flex-1 w-full max-w-[640px] mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Room Code Section */}
        <section className="w-full flex flex-col items-center">
          <p className="font-mono text-xs text-[#7df4ff] uppercase mb-3 tracking-widest opacity-90 font-bold">
            Room Code
          </p>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex gap-2 sm:gap-3">
              {codeChars.map((char, index) => (
                <div
                  key={index}
                  className="w-14 sm:w-16 h-18 sm:h-20 bg-[#171f33] rounded-lg flex items-center justify-center neon-box text-[#00eefc] font-mono text-3xl sm:text-4xl font-extrabold select-all"
                >
                  {char}
                </div>
              ))}
            </div>

            <button
              onClick={copyCode}
              aria-label="Copy Room Code"
              title="Copy code to clipboard"
              className="w-14 sm:w-16 h-18 sm:h-20 rounded-lg bg-[#2d3449] border-2 border-[#514255] flex flex-col items-center justify-center text-[#d4c0d7] hover:text-[#7df4ff] hover:border-[#00eefc] hover:bg-[#31394d] transition-all active:scale-95 cursor-pointer group"
            >
              <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span className="text-[10px] font-mono mt-1 font-bold">
                {copied ? 'COPIED' : 'COPY'}
              </span>
            </button>
          </div>
        </section>

        {/* Sarcastic Status Banner */}
        <section className="bg-[#171f33] border-2 border-[#2d3449] p-3.5 rounded-xl sarcasm-card text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#e7006e] to-transparent opacity-50"></div>
          <p className="font-mono text-xs text-[#ffb1c3] font-bold uppercase tracking-wider animate-pulse">
            {isHost
              ? '🎮 YOU ARE THE HOST — GATHER YOUR CREW AND START'
              : 'WAITING FOR THE HOST TO STOP EATING SNACKS...'}
          </p>
        </section>

        {/* Player List */}
        <section className="w-full flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-extrabold text-[#dae2fd]">
              Players ({room.players.length}/{room.maxPlayers})
            </h2>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00eefc] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7df4ff]"></span>
              </span>
              <span className="font-mono text-xs text-[#7df4ff] font-bold">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {room.players.map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                isCurrentUser={player.id === playerId}
                index={index}
              />
            ))}

            {Array.from({ length: emptySlotsCount }).map((_, idx) => (
              <div
                key={`empty-${idx}`}
                className="bg-[#0b1326] border-2 border-dashed border-[#514255] rounded-xl p-4 flex items-center justify-center gap-2 opacity-50 select-none"
              >
                <span className="material-symbols-outlined text-[#9d8ba0] text-xl">
                  hourglass_empty
                </span>
                <span className="font-mono text-xs text-[#9d8ba0] font-bold">
                  Waiting...
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Action Button */}
        <div className="mt-auto pt-4 flex flex-col items-center gap-3">
          {isHost ? (
            <button
              id="start-game-btn"
              type="button"
              onClick={onStartGame}
              disabled={!canStart}
              className="neo-button-primary w-full h-16 bg-[#bd00ff] text-white rounded-xl font-extrabold text-xl border-4 border-[#520071] flex items-center justify-center gap-3 uppercase tracking-wide cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>START GAME</span>
              <span className="material-symbols-outlined text-2xl">rocket_launch</span>
            </button>
          ) : (
            <div className="w-full bg-[#171f33] border-2 border-[#2d3449] p-4 rounded-xl text-center">
              <p className="font-mono text-sm text-[#d4c0d7] font-bold animate-pulse">
                Waiting for host to launch the game...
              </p>
            </div>
          )}

          {isHost && room.players.length < 2 && (
            <p className="font-mono text-xs text-[#9d8ba0] text-center">
              * Need at least 2 players in the lobby to start
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
