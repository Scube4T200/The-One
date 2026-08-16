import { useState, useEffect } from 'react';
import TopAppBar from '../components/TopAppBar.jsx';

export default function VotingScreen({ room, playerId, onLeave, onSubmitVote }) {
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(room.settings?.votingTime || 30);

  const question = room.currentQuestion || {
    text: 'Who is most likely to do something wild?',
    trait: 'POSITIVE',
    askerName: 'Asker'
  };

  const isSelf = (targetId) => targetId === playerId;
  const isVoterLocked = (id) => (room.voterIds || []).includes(id);

  // Check if current user is already counted in voterIds
  useEffect(() => {
    if (room.voterIds && room.voterIds.includes(playerId)) {
      setHasVoted(true);
    }
  }, [room.voterIds, playerId]);

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-submit on timer expiration
  useEffect(() => {
    if (timeLeft === 0 && !hasVoted) {
      setHasVoted(true);
      if (selectedPlayerId && selectedPlayerId !== playerId) {
        onSubmitVote(selectedPlayerId);
      } else {
        onSubmitVote(null);
      }
    }
  }, [timeLeft, hasVoted, selectedPlayerId, playerId, onSubmitVote]);

  const handleLockIn = () => {
    if (!selectedPlayerId || selectedPlayerId === playerId || hasVoted) return;
    setHasVoted(true);
    onSubmitVote(selectedPlayerId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern pb-28">
      <TopAppBar
        onLeave={onLeave}
        roomCode={room.code}
        currentRound={room.currentRound}
        totalRounds={room.totalRounds}
        playerName={room.players.find(p => p.id === playerId)?.name}
      />

      <main className="flex-1 w-full max-w-[620px] mx-auto px-4 pt-6 flex flex-col gap-6 relative z-10">
        {/* Top Section: Question & Timer */}
        <div className="flex flex-col items-center relative">
          {/* Timer & Round Badge */}
          <div className="w-full flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#171f33] text-[#ffb1c3] border border-[#e7006e]/40">
              {question.trait === 'POSITIVE' ? '✨ POSITIVE (+1000)' : '💀 NEGATIVE (-1000)'}
            </span>

            <div className="bg-[#171f33] border-2 border-[#00eefc] rounded-full px-3.5 py-1 flex items-center gap-1.5 shadow-[0_0_12px_rgba(0,238,252,0.5)] animate-pulse">
              <span className="material-symbols-outlined text-[#00eefc] text-lg">timer</span>
              <span className="font-mono text-sm font-black text-[#00eefc]">
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Sarcasm / Question Card */}
          <div className="bg-[#dae2fd] text-[#060e20] w-full rounded-2xl border-4 border-[#2d3449] p-6 shadow-[0_8px_0_0_#131b2e] transform -rotate-1 mt-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-white/40 pointer-events-none"></div>
            <p className="font-mono text-[11px] font-bold text-[#514255] uppercase tracking-widest text-center mb-1">
              Asked by {question.askerName}
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-center leading-tight uppercase tracking-tight">
              "{question.text}"
            </h2>
          </div>
        </div>

        {/* Voting Status */}
        <div className="text-center">
          <p className="text-xs font-mono text-[#d4c0d7] font-bold uppercase tracking-wider">
            {hasVoted ? (
              <span className="text-[#00eefc] animate-pulse">
                ✓ Vote locked in! Waiting for others ({room.votesCount || 0}/{room.players.length})...
              </span>
            ) : (
              'Select a player to cast your vote:'
            )}
          </p>
        </div>

        {/* Voting Grid */}
        <div className="grid grid-cols-2 gap-3.5 w-full">
          {room.players.map((player) => {
            const isMe = isSelf(player.id);
            const isSelected = selectedPlayerId === player.id;

            if (isMe) {
              return (
                <div
                  key={player.id}
                  className="w-full aspect-square bg-[#131b2e] border-4 border-[#2d3449] rounded-2xl flex flex-col items-center justify-center p-3 opacity-40 cursor-not-allowed shadow-inner"
                >
                  <div className="w-14 h-14 rounded-full bg-[#171f33] flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-2xl text-[#9d8ba0]">person</span>
                  </div>
                  <span className="text-sm font-bold text-[#9d8ba0] truncate max-w-[120px]">
                    {player.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#9d8ba0] mt-0.5">
                    (Can't vote self)
                  </span>
                </div>
              );
            }

            if (isSelected) {
              return (
                <button
                  key={player.id}
                  type="button"
                  disabled={hasVoted}
                  className="w-full aspect-square bg-[#bd00ff] border-4 border-[#ecb2ff] rounded-2xl flex flex-col items-center justify-center p-3 shadow-[0_4px_0_0_#520071,0_0_25px_rgba(189,0,255,0.6)] transform scale-[1.03] transition-all relative overflow-hidden cursor-pointer"
                >
                  <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/25 to-transparent pointer-events-none"></div>
                  <div className="w-14 h-14 rounded-full bg-[#520071] flex items-center justify-center mb-2 border-2 border-[#ecb2ff] shadow-[0_0_10px_#ecb2ff]">
                    <span className="material-symbols-outlined text-3xl text-white">check_circle</span>
                  </div>
                  <span className="text-base font-extrabold text-white truncate max-w-[120px] neon-text-glow">
                    {player.name}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-white/90 mt-0.5 uppercase tracking-wider">
                    SELECTED
                  </span>
                </button>
              );
            }

            return (
              <button
                key={player.id}
                type="button"
                disabled={hasVoted}
                onClick={() => setSelectedPlayerId(player.id)}
                className="w-full aspect-square bg-[#171f33] border-4 border-[#514255] hover:border-[#00eefc] rounded-2xl flex flex-col items-center justify-center p-3 shadow-[0_4px_0_0_#131b2e] hover:bg-[#222a3d] transition-all active:translate-y-1 active:shadow-none cursor-pointer group disabled:cursor-not-allowed"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-2 border-2 border-[#2d3449] group-hover:border-[#00eefc] transition-colors"
                  style={{ backgroundColor: player.avatarColor || '#2d3449' }}
                >
                  <span className="material-symbols-outlined text-2xl text-white">person</span>
                </div>
                <span className="text-base font-bold text-[#dae2fd] truncate max-w-[120px]">
                  {player.name}
                </span>
                {isVoterLocked(player.id) && (
                  <span className="font-mono text-[10px] text-[#7df4ff] mt-0.5">
                    ✓ Voted
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </main>

      {/* Sticky Bottom Action Area */}
      <div className="fixed bottom-0 left-0 w-full px-4 pb-6 pt-3 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/95 to-transparent z-40 flex justify-center">
        <div className="w-full max-w-[620px]">
          <button
            type="button"
            onClick={handleLockIn}
            disabled={!selectedPlayerId || hasVoted}
            className="neo-button-tertiary w-full bg-[#e7006e] text-white border-4 border-[#66002c] rounded-xl h-18 font-extrabold text-xl flex justify-center items-center gap-2 uppercase tracking-wide cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_6px_0_0_#66002c]"
          >
            <span>{hasVoted ? 'VOTE LOCKED IN' : 'LOCK IN VOTE'}</span>
            <span className="material-symbols-outlined text-2xl">how_to_vote</span>
          </button>
        </div>
      </div>
    </div>
  );
}
