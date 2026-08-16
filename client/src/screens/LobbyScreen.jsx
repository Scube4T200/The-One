import { useState } from 'react';
import TopAppBar from '../components/TopAppBar.jsx';
import PlayerCard from '../components/PlayerCard.jsx';

export default function LobbyScreen({ room, playerId, onLeave, onStartGame, onUpdateSettings }) {
  const [copied, setCopied] = useState(false);
  const isHost = room.hostId === playerId;
  const canStart = isHost && room.players.length >= 2;
  const codeChars = (room.code || 'ABCDE').split('');

  const currentVotingTime = room.settings?.votingTime || 30;
  const currentTotalRounds = room.settings?.totalRounds || room.totalRounds || 3;

  const handleVotingTimeChange = (time) => {
    if (!isHost || !onUpdateSettings) return;
    onUpdateSettings({
      votingTime: time,
      totalRounds: currentTotalRounds
    });
  };

  const handleTotalRoundsChange = (rounds) => {
    if (!isHost || !onUpdateSettings) return;
    const clampedRounds = Math.min(7, Math.max(2, rounds));
    onUpdateSettings({
      votingTime: currentVotingTime,
      totalRounds: clampedRounds
    });
  };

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
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern pb-10">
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
                  className="w-13 sm:w-16 h-16 sm:h-20 bg-[#171f33] rounded-lg flex items-center justify-center neon-box text-[#00eefc] font-mono text-2xl sm:text-4xl font-extrabold select-all"
                >
                  {char}
                </div>
              ))}
            </div>

            <button
              onClick={copyCode}
              aria-label="Copy Room Code"
              title="Copy code to clipboard"
              className="w-13 sm:w-16 h-16 sm:h-20 rounded-lg bg-[#2d3449] border-2 border-[#514255] flex flex-col items-center justify-center text-[#d4c0d7] hover:text-[#7df4ff] hover:border-[#00eefc] hover:bg-[#31394d] transition-all active:scale-95 cursor-pointer group"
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
              ? '🎮 YOU ARE THE HOST — CONFIGURE RULES AND LAUNCH'
              : 'WAITING FOR THE HOST TO STOP EATING SNACKS...'}
          </p>
        </section>

        {/* Player List */}
        <section className="w-full flex flex-col">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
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

        {/* Game Settings Panel */}
        <section className="w-full bg-[#171f33] border-4 border-[#2d3449] rounded-2xl p-5 shadow-[0_6px_0_0_#131b2e] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00eefc] via-[#bd00ff] to-[#e7006e] opacity-80"></div>
          
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-xs font-black text-[#00eefc] uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">tune</span>
              GAME SETTINGS
            </h3>
            {!isHost && (
              <span className="text-[10px] font-mono font-bold text-[#9d8ba0] uppercase bg-[#131b2e] px-2 py-0.5 rounded border border-[#2d3449]">
                Host Configured
              </span>
            )}
          </div>

          {isHost ? (
            /* Host Interactive Controls */
            <div className="flex flex-col gap-4">
              {/* Voting Time */}
              <div>
                <label className="text-xs font-mono font-bold text-[#d4c0d7] uppercase mb-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#00eefc]">timer</span>
                  Voting Time
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[15, 30, 60].map((sec) => {
                    const isActive = currentVotingTime === sec;
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => handleVotingTimeChange(sec)}
                        className={`h-11 rounded-xl font-mono text-sm font-black border-2 transition-all cursor-pointer flex items-center justify-center gap-1 ${
                          isActive
                            ? 'bg-[#00eefc] text-[#00363a] border-[#7df4ff] shadow-[0_0_12px_rgba(0,238,252,0.6)] scale-[1.02]'
                            : 'bg-[#131b2e] text-[#dae2fd] border-[#514255] hover:border-[#00eefc]/50 hover:bg-[#222a3d]'
                        }`}
                      >
                        <span>{sec}s</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Total Rounds */}
              <div>
                <label className="text-xs font-mono font-bold text-[#d4c0d7] uppercase mb-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-[#bd00ff]">replay</span>
                  Total Rounds
                </label>
                <div className="flex items-center justify-between bg-[#131b2e] border-2 border-[#514255] rounded-xl p-1.5 shadow-inner">
                  <button
                    type="button"
                    onClick={() => handleTotalRoundsChange(currentTotalRounds - 1)}
                    disabled={currentTotalRounds <= 2}
                    aria-label="Decrease rounds"
                    className="w-12 h-11 rounded-lg bg-[#222a3d] border-2 border-[#2d3449] hover:border-[#bd00ff] hover:bg-[#bd00ff]/20 text-[#ecb2ff] flex items-center justify-center transition-all active:scale-95 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#222a3d] disabled:hover:border-[#2d3449]"
                  >
                    <span className="material-symbols-outlined text-2xl font-bold">remove</span>
                  </button>

                  <div className="flex flex-col items-center justify-center px-4">
                    <span className="font-mono text-xl font-black text-[#ecb2ff] tracking-tight neon-text-glow">
                      {currentTotalRounds} Rounds
                    </span>
                    <span className="text-[9px] font-mono text-[#9d8ba0] uppercase font-bold tracking-widest">
                      (Min 2 • Max 7)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTotalRoundsChange(currentTotalRounds + 1)}
                    disabled={currentTotalRounds >= 7}
                    aria-label="Increase rounds"
                    className="w-12 h-11 rounded-lg bg-[#222a3d] border-2 border-[#2d3449] hover:border-[#bd00ff] hover:bg-[#bd00ff]/20 text-[#ecb2ff] flex items-center justify-center transition-all active:scale-95 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#222a3d] disabled:hover:border-[#2d3449]"
                  >
                    <span className="material-symbols-outlined text-2xl font-bold">add</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Player Read-Only Preview */
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#131b2e] border-2 border-[#2d3449] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00eefc]/15 border border-[#00eefc]/40 flex items-center justify-center text-[#00eefc]">
                  <span className="material-symbols-outlined text-xl">timer</span>
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-[#9d8ba0] uppercase">Voting Timer</p>
                  <p className="font-mono text-base font-black text-[#00eefc]">{currentVotingTime} Seconds</p>
                </div>
              </div>

              <div className="bg-[#131b2e] border-2 border-[#2d3449] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#bd00ff]/15 border border-[#bd00ff]/40 flex items-center justify-center text-[#ecb2ff]">
                  <span className="material-symbols-outlined text-xl">replay</span>
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-[#9d8ba0] uppercase">Game Length</p>
                  <p className="font-mono text-base font-black text-[#ecb2ff]">{currentTotalRounds} {currentTotalRounds === 1 ? 'Round' : 'Rounds'}</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Action Button */}
        <div className="mt-auto pt-2 flex flex-col items-center gap-3">
          {isHost ? (
            <button
              id="start-game-btn"
              type="button"
              onClick={onStartGame}
              disabled={!canStart}
              className="neo-button-primary w-full h-16 bg-[#bd00ff] text-white rounded-xl font-extrabold text-xl border-4 border-[#520071] flex items-center justify-center gap-3 uppercase tracking-wide cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_6px_0_0_#520071]"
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
