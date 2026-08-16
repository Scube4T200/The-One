import TopAppBar from '../components/TopAppBar.jsx';

export default function GameOverScreen({ room, playerId, onLeave, onPlayAgain }) {
  const isHost = room.hostId === playerId;

  // Sort players by score descending
  const sortedPlayers = [...room.players].sort((a, b) => b.score - a.score);
  const totalPlayers = sortedPlayers.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern pb-12">
      <TopAppBar
        onLeave={onLeave}
        roomCode={room.code}
        playerName={room.players.find(p => p.id === playerId)?.name}
      />

      <main className="flex-1 w-full max-w-[620px] mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Header */}
        <header className="text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-[#bd00ff]/20 text-[#ecb2ff] font-mono text-xs font-bold mb-2 border border-[#bd00ff]/40 uppercase tracking-widest">
            ALL {room.settings?.totalRounds || room.totalRounds || 3} ROUNDS COMPLETE
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#dae2fd] uppercase tracking-tight italic logo-glow">
            GAME OVER
          </h2>
          <p className="font-mono text-sm text-[#00eefc] mt-2 uppercase tracking-widest font-black">
            THE FINAL VERDICT
          </p>
        </header>

        {/* Leaderboard */}
        <section className="flex flex-col gap-3.5 my-auto">
          {sortedPlayers.map((player, index) => {
            const isFirst = index === 0;
            const isLast = totalPlayers > 1 && index === totalPlayers - 1;
            const isMe = player.id === playerId;
            const formattedScore = player.score > 0 ? `+${player.score}` : `${player.score}`;

            // 1st Place - The GOOD one
            if (isFirst) {
              return (
                <div
                  key={player.id}
                  className="bg-[#171f33] rounded-2xl p-5 border-4 border-[#10b981] shadow-[0_0_25px_rgba(16,185,129,0.4),0_6px_0_0_#065f46] relative overflow-hidden flex items-center justify-between transform scale-[1.02] animate-scale-up"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/40 via-white/30 to-emerald-400/40 pointer-events-none"></div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 bg-[#065f46] text-white rounded-full flex items-center justify-center font-black text-2xl shadow-lg border-2 border-emerald-400">
                      👑
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black text-white uppercase truncate max-w-[150px]">
                          {player.name}
                        </h3>
                        {isMe && (
                          <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/50">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-sm font-black text-[#dae2fd] uppercase tracking-wider mt-0.5">
                        THE <span className="text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.8)] font-black">GOOD</span> ONE
                      </p>
                    </div>
                  </div>
                  <div className="text-right relative z-10">
                    <span className="font-mono text-3xl font-black text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.6)]">
                      {formattedScore}
                    </span>
                    <p className="font-mono text-[10px] text-[#d4c0d7] uppercase tracking-widest font-bold">
                      PTS
                    </p>
                  </div>
                </div>
              );
            }

            // Last Place - The BAD one
            if (isLast) {
              return (
                <div
                  key={player.id}
                  className="bg-[#131b2e] rounded-2xl p-4.5 border-4 border-[#f43f5e] shadow-[0_0_20px_rgba(244,63,94,0.4),0_6px_0_0_#881337] relative overflow-hidden flex items-center justify-between animate-scale-up mt-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-rose-500/50 via-red-500/30 to-rose-500/50 pointer-events-none"></div>
                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className="w-12 h-12 bg-[#881337] text-white rounded-full flex items-center justify-center font-black text-xl shadow-lg border-2 border-rose-500">
                      💀
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-black text-[#dae2fd] uppercase truncate max-w-[140px]">
                          {player.name}
                        </h3>
                        {isMe && (
                          <span className="text-[10px] font-mono font-bold text-rose-300 bg-rose-950/80 px-1.5 py-0.5 rounded border border-rose-500/50">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs font-black text-[#dae2fd] uppercase tracking-wider mt-0.5">
                        THE <span className="text-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)] font-black">BAD</span> ONE
                      </p>
                    </div>
                  </div>
                  <div className="text-right relative z-10">
                    <span className="font-mono text-2xl font-black text-rose-400 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]">
                      {formattedScore}
                    </span>
                    <p className="font-mono text-[10px] text-[#9d8ba0] uppercase tracking-widest font-bold">
                      PTS
                    </p>
                  </div>
                </div>
              );
            }

            // Middle Placings (2nd, 3rd, etc.)
            return (
              <div
                key={player.id}
                className="bg-[#171f33] rounded-xl p-4 border-4 border-[#2d3449] relative flex items-center justify-between shadow-[0_4px_0_0_#131b2e] animate-scale-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#31394d] rounded-full flex items-center justify-center font-mono text-sm font-black text-[#dae2fd]">
                    #{index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[#dae2fd] uppercase truncate max-w-[150px]">
                        {player.name}
                      </h3>
                      {isMe && (
                        <span className="text-[10px] font-mono font-bold text-[#00eefc] bg-[#00eefc]/15 px-1.5 py-0.5 rounded border border-[#00eefc]/40">
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[10px] text-[#9d8ba0] uppercase tracking-wider mt-0.5">
                      Survivor
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xl font-bold text-[#d4c0d7]">
                    {formattedScore}
                  </span>
                  <p className="font-mono text-[10px] text-[#9d8ba0] uppercase font-bold">
                    PTS
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Action Button */}
        <div className="mt-auto pt-6 flex flex-col items-center gap-3">
          {isHost ? (
            <button
              type="button"
              onClick={onPlayAgain}
              className="neo-button-primary w-full h-18 bg-[#bd00ff] text-white font-extrabold text-2xl uppercase rounded-xl border-4 border-[#74009f] flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_0_0_#74009f]"
            >
              <span>PLAY AGAIN</span>
              <span className="material-symbols-outlined text-3xl">replay</span>
            </button>
          ) : (
            <div className="w-full bg-[#171f33] border-2 border-[#2d3449] p-4 rounded-xl text-center">
              <p className="font-mono text-xs text-[#d4c0d7] font-bold uppercase tracking-widest animate-pulse">
                Waiting for host to restart game...
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
