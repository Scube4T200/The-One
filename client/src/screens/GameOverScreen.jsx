import TopAppBar from '../components/TopAppBar.jsx';

export default function GameOverScreen({ room, playerId, onLeave, onPlayAgain }) {
  const isHost = room.hostId === playerId;

  // Sort players by score descending
  const sortedPlayers = [...room.players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];
  const lastPlace = sortedPlayers.length > 2 ? sortedPlayers[sortedPlayers.length - 1] : null;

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
            ALL ROUNDS COMPLETE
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
            const isLast = lastPlace && player.id === lastPlace.id;
            const isMe = player.id === playerId;

            // 1st Place (Winner)
            if (isFirst) {
              return (
                <div
                  key={player.id}
                  className="bg-[#171f33] rounded-2xl p-5 border-4 border-[#bd00ff] shadow-[0_0_25px_rgba(189,0,255,0.4),0_6px_0_0_#520071] relative overflow-hidden flex items-center justify-between transform scale-[1.02] animate-scale-up"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-white/20 pointer-events-none"></div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-13 h-13 bg-[#bd00ff] text-white rounded-full flex items-center justify-center font-black text-2xl shadow-lg border-2 border-[#ecb2ff]">
                      👑
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black text-white uppercase truncate max-w-[150px]">
                          {player.name}
                        </h3>
                        {isMe && (
                          <span className="text-[10px] font-mono font-bold text-[#00eefc] bg-[#00eefc]/15 px-2 py-0.5 rounded border border-[#00eefc]/40">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs font-black text-[#00eefc] uppercase tracking-wider mt-0.5">
                        ⭐ THE ONE
                      </p>
                    </div>
                  </div>
                  <div className="text-right relative z-10">
                    <span className="font-mono text-3xl font-black text-[#ecb2ff] neon-text-glow">
                      {player.score}
                    </span>
                    <p className="font-mono text-[10px] text-[#d4c0d7] uppercase tracking-widest font-bold">
                      PTS
                    </p>
                  </div>
                </div>
              );
            }

            // Last Place (Worst Vibe)
            if (isLast) {
              return (
                <div
                  key={player.id}
                  className="bg-[#131b2e] rounded-xl p-4 border-4 border-[#93000a] relative flex items-center justify-between shadow-[0_4px_0_0_#690005] animate-scale-up mt-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className="w-10 h-10 bg-[#93000a] rounded-full flex items-center justify-center font-mono text-sm font-black text-[#ffdad6]">
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-[#dae2fd] opacity-60 line-through uppercase truncate max-w-[140px]">
                          {player.name}
                        </h3>
                        {isMe && (
                          <span className="text-[10px] font-mono font-bold text-[#ffb4ab] bg-[#93000a]/50 px-1.5 py-0.5 rounded">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="bg-[#93000a] text-[#ffdad6] font-mono text-[10px] font-bold px-2 py-0.5 rounded mt-1 inline-block uppercase tracking-wider">
                        💀 WORST VIBE
                      </div>
                    </div>
                  </div>
                  <div className="text-right relative z-10 opacity-70">
                    <span className="font-mono text-xl font-bold text-[#ffb4ab]">
                      {player.score}
                    </span>
                    <p className="font-mono text-[10px] text-[#9d8ba0] uppercase font-bold">
                      PTS
                    </p>
                  </div>
                </div>
              );
            }

            // Standard Placings (2nd, 3rd, etc.)
            return (
              <div
                key={player.id}
                className="bg-[#171f33] rounded-xl p-4 border-4 border-[#2d3449] relative flex items-center justify-between shadow-[0_4px_0_0_#131b2e] animate-scale-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#31394d] rounded-full flex items-center justify-center font-mono text-sm font-black text-[#dae2fd]">
                    {index + 1}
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
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xl font-bold text-[#d4c0d7]">
                    {player.score}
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
