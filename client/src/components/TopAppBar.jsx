export default function TopAppBar({ onLeave, roomCode, currentRound, totalRounds, playerName }) {
  return (
    <header className="w-full top-0 sticky border-b-4 border-[#2d3449] shadow-[0_4px_0_0_rgba(45,52,73,1)] bg-[#0b1326] z-50">
      <div className="flex items-center justify-between px-4 md:px-8 h-16 w-full max-w-[900px] mx-auto">
        {onLeave ? (
          <button
            onClick={onLeave}
            title="Leave Game"
            className="text-[#d4c0d7] hover:text-[#00eefc] transition-colors active:translate-y-0.5 p-2 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
        ) : (
          <div className="w-10 flex items-center justify-center text-[#d4c0d7]">
            <span className="material-symbols-outlined text-2xl">sports_esports</span>
          </div>
        )}

        <div className="text-center flex items-center gap-2">
          <h1 className="font-extrabold text-2xl md:text-3xl text-[#bd00ff] tracking-tighter italic logo-glow select-none">
            THE ONE
          </h1>
          {currentRound && totalRounds && (
            <span className="text-[11px] font-mono font-bold bg-[#171f33] text-[#7df4ff] border border-[#00eefc]/40 px-2 py-0.5 rounded-full">
              R{currentRound}/{totalRounds}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {roomCode && (
            <div className="hidden sm:flex items-center gap-1 font-mono text-xs text-[#00eefc] bg-[#171f33] px-2.5 py-1 rounded border border-[#2d3449]">
              <span className="text-[#9d8ba0]">CODE:</span>
              <span className="font-bold tracking-widest">{roomCode}</span>
            </div>
          )}
          <div
            title={playerName ? `Player: ${playerName}` : 'Player'}
            className="w-9 h-9 rounded-full bg-[#171f33] border-2 border-[#2d3449] flex items-center justify-center text-[#d4c0d7]"
          >
            <span className="material-symbols-outlined text-xl">account_circle</span>
          </div>
        </div>
      </div>
    </header>
  );
}
