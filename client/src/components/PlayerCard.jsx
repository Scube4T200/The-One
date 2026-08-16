export default function PlayerCard({ player, isCurrentUser, index }) {
  return (
    <div
      className="glass-card p-4 flex flex-col items-center gap-3 animate-slide-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'backwards' }}
    >
      {/* Avatar */}
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-lg"
        style={{ backgroundColor: player.avatarColor }}
      >
        {player.name.charAt(0).toUpperCase()}
      </div>

      {/* Name */}
      <div className="text-center">
        <p className="text-sm font-semibold text-text-primary truncate max-w-[120px]">
          {player.isHost && <span className="mr-1">👑</span>}
          {player.name}
        </p>
        {isCurrentUser && (
          <p className="text-xs text-accent font-medium mt-0.5">You</p>
        )}
      </div>
    </div>
  );
}
