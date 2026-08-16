export default function PlayerCard({ player, isCurrentUser, index }) {
  const borderClasses = [
    'player-chip-border-1',
    'player-chip-border-2',
    'player-chip-border-3',
    'player-chip-border-4',
    'player-chip-border-5',
    'player-chip-border-6',
    'player-chip-border-7',
    'player-chip-border-8'
  ];
  const borderClass = borderClasses[index % borderClasses.length];

  return (
    <div
      className={`bg-[#171f33] rounded-xl p-3.5 flex items-center gap-3.5 animate-scale-up ${borderClass} border border-[#2d3449]/80 shadow-[0_4px_0_0_#131b2e] transition-transform hover:translate-y-[-2px]`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base text-white shadow-inner flex-shrink-0"
        style={{
          backgroundColor: player.avatarColor || '#bd00ff',
          boxShadow: `0 0 10px ${player.avatarColor || '#bd00ff'}60`
        }}
      >
        {player.isHost ? (
          <span className="material-symbols-outlined text-xl">star</span>
        ) : (
          <span className="material-symbols-outlined text-xl">person</span>
        )}
      </div>

      <div className="flex flex-col min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-[#dae2fd] truncate">
            {player.name}
          </span>
          {isCurrentUser && (
            <span className="text-[10px] font-mono font-bold text-[#00eefc] bg-[#00eefc]/10 px-1.5 py-0.2 rounded border border-[#00eefc]/30 flex-shrink-0">
              YOU
            </span>
          )}
        </div>
        <span className="text-[11px] font-mono text-[#d4c0d7]/70 uppercase tracking-wider mt-0.5">
          {player.isHost ? '👑 Host' : 'Joined'}
        </span>
      </div>
    </div>
  );
}
