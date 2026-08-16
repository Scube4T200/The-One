import TopAppBar from '../components/TopAppBar.jsx';

export default function ResultScreen({ room, playerId, onLeave, onNextRound }) {
  const isHost = room.hostId === playerId;
  const result = room.roundResult || {
    question: 'Who would do this?',
    trait: 'POSITIVE',
    roundNumber: room.currentRound,
    winnerIds: [],
    breakdown: []
  };

  const isLastRound = room.currentRound >= room.totalRounds;

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern pb-12">
      <TopAppBar
        onLeave={onLeave}
        roomCode={room.code}
        currentRound={room.currentRound}
        totalRounds={room.totalRounds}
        playerName={room.players.find(p => p.id === playerId)?.name}
      />

      <main className="flex-1 w-full max-w-[620px] mx-auto px-4 py-6 flex flex-col gap-6">
        {/* Sarcasm Card (The Question) */}
        <div className="bg-[#dae2fd] border-4 border-[#060e20] rounded-2xl p-6 shadow-[0_8px_0_0_#131b2e] relative overflow-hidden flex flex-col gap-2">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20 pointer-events-none"></div>
          <div className="font-mono text-xs text-[#2d3449] font-bold uppercase tracking-widest text-center opacity-90">
            Round {room.currentRound} of {room.totalRounds} Complete
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#060e20] text-center leading-tight uppercase">
            "{result.question}"
          </h2>
        </div>

        {/* Results Breakdown */}
        <section className="flex flex-col gap-5 my-auto">
          {result.breakdown.map((item, index) => {
            const isWinner = result.winnerIds.includes(item.id);
            const isMe = item.id === playerId;

            return (
              <div
                key={item.id}
                className={`flex flex-col gap-2 relative transition-all animate-scale-up ${
                  isWinner ? 'scale-[1.01]' : 'opacity-85'
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {/* Winner Badge */}
                {isWinner && (
                  <div className="absolute -top-3.5 right-0 z-10 bg-[#bd00ff] text-white font-mono text-[11px] font-black px-3 py-0.5 rounded-full border-2 border-[#ecb2ff] uppercase flex items-center gap-1 shadow-lg transform rotate-2 animate-pulse">
                    <span className="material-symbols-outlined text-[14px]">star</span>
                    THE ONE
                  </div>
                )}

                <div className="flex items-center justify-between">
                  {/* Player Chip */}
                  <div
                    className={`rounded-r-full py-1.5 px-4 flex items-center gap-2 shadow-[0_2px_0_0_rgba(0,0,0,0.5)] border-l-4 ${
                      isWinner
                        ? 'bg-[#222a3d] border-[#00eefc]'
                        : 'bg-[#171f33] border-[#bd00ff]'
                    }`}
                  >
                    <span className="text-sm font-extrabold text-[#dae2fd] uppercase truncate max-w-[140px]">
                      {item.name} {isMe && '(YOU)'}
                    </span>
                  </div>

                  {/* Point Indicator */}
                  {item.pointChange !== 0 ? (
                    <div
                      className={`font-mono text-xs font-black px-2.5 py-1 rounded border ${
                        item.pointChange > 0
                          ? 'bg-[#00363a] text-[#00eefc] border-[#00eefc] shadow-[0_0_10px_rgba(0,238,252,0.3)]'
                          : 'bg-[#690005] text-[#ffb4ab] border-[#ffb4ab] shadow-[0_0_10px_rgba(255,180,171,0.3)]'
                      }`}
                    >
                      {item.pointChange > 0 ? `+${item.pointChange} PTS` : `${item.pointChange} PTS`}
                    </div>
                  ) : (
                    <div className="font-mono text-xs text-[#9d8ba0] px-2 py-0.5">
                      0 PTS
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="w-full h-7 bg-[#060e20] rounded-full border-2 border-[#2d3449] overflow-hidden relative shadow-inner">
                  <div
                    className={`h-full rounded-full grow-bar flex items-center justify-end px-3 font-mono text-xs font-black transition-all ${
                      isWinner
                        ? 'bg-gradient-to-r from-[#00eefc] to-[#7df4ff] text-[#00363a] shadow-[inset_0_2px_4px_rgba(255,255,255,0.6)]'
                        : 'bg-[#2d3449] text-[#d4c0d7]'
                    }`}
                    style={{
                      width: `${Math.max(item.percentage, 8)}%`,
                      animationDelay: `${index * 150}ms`
                    }}
                  >
                    {item.percentage}% ({item.votes} {item.votes === 1 ? 'vote' : 'votes'})
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Action Area */}
        <div className="mt-auto pt-6 flex flex-col items-center gap-3">
          {isHost ? (
            <button
              type="button"
              onClick={onNextRound}
              className="neo-button-secondary w-full h-18 bg-[#00eefc] text-[#00363a] font-extrabold text-xl uppercase border-4 border-[#004f54] rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_6px_0_0_#004f54]"
            >
              <span>{isLastRound ? 'VIEW FINAL VERDICT' : 'NEXT ROUND'}</span>
              <span className="material-symbols-outlined text-2xl font-black">arrow_forward</span>
            </button>
          ) : (
            <div className="w-full bg-[#171f33] border-2 border-[#2d3449] p-4 rounded-xl text-center">
              <p className="font-mono text-xs text-[#d4c0d7] font-bold uppercase tracking-widest animate-pulse">
                Waiting for host to continue...
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
