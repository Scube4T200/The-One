import { useState, useRef } from 'react';

export default function HomeScreen({ onCreateRoom, onJoinRoom, isConnected }) {
  const [playerName, setPlayerName] = useState('');
  const [codeDigits, setCodeDigits] = useState(['', '', '', '', '']);
  const [errorMsg, setErrorMsg] = useState('');
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

  const fullCode = codeDigits.join('').toUpperCase();

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text') || '';
    const cleanVal = pastedText.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!cleanVal) return;

    const chars = cleanVal.slice(0, 5).split('');
    const newDigits = ['', '', '', '', ''];
    chars.forEach((ch, idx) => {
      if (idx < 5) newDigits[idx] = ch;
    });
    setCodeDigits(newDigits);

    // Shift focus to the last filled box or final box
    const focusIndex = Math.min(chars.length - 1, 4);
    if (focusIndex >= 0 && inputRefs[focusIndex]?.current) {
      inputRefs[focusIndex].current.focus();
    }
  };

  const handleDigitChange = (index, value) => {
    const cleanVal = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    // In case paste was captured by onChange
    if (cleanVal.length > 1) {
      const chars = cleanVal.slice(0, 5).split('');
      const newDigits = [...codeDigits];
      chars.forEach((ch, idx) => {
        if (idx < 5) newDigits[idx] = ch;
      });
      setCodeDigits(newDigits);
      const focusIndex = Math.min(chars.length - 1, 4);
      inputRefs[focusIndex]?.current?.focus();
      return;
    }

    const newDigits = [...codeDigits];
    newDigits[index] = cleanVal;
    setCodeDigits(newDigits);

    if (cleanVal && index < 4) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!codeDigits[index] && index > 0) {
        inputRefs[index - 1].current?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (e.key === 'ArrowRight' && index < 4) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!playerName.trim()) {
      setErrorMsg('Please enter your name first!');
      setTimeout(() => setErrorMsg(''), 3000);
      return;
    }
    onCreateRoom(playerName.trim());
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if (!playerName.trim()) {
      setErrorMsg('Please enter your name first!');
      setTimeout(() => setErrorMsg(''), 3000);
      return;
    }
    if (fullCode.length !== 5) {
      setErrorMsg('Please enter a 5-letter room code!');
      setTimeout(() => setErrorMsg(''), 3000);
      return;
    }
    onJoinRoom(fullCode, playerName.trim());
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden bg-pattern">
      {/* Ambient glow blobs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[140vw] h-[140vw] md:w-[70vw] md:h-[70vw] bg-[#bd00ff] rounded-full mix-blend-screen filter blur-[120px] opacity-15 pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 right-0 w-[90vw] h-[90vw] md:w-[50vw] md:h-[50vw] bg-[#00eefc] rounded-full mix-blend-screen filter blur-[120px] opacity-15 pointer-events-none -z-10"></div>

      <main className="w-full max-w-[540px] flex flex-col gap-6 z-10 my-auto">
        {/* Header Section */}
        <header className="text-center flex flex-col items-center gap-3">
          <h1 className="font-extrabold text-6xl sm:text-7xl text-[#bd00ff] tracking-tighter italic logo-glow select-none">
            THE ONE
          </h1>
          <div className="bg-[#dae2fd] text-[#0b1326] font-mono text-xs font-black py-1.5 px-4 rounded-full inline-block transform -rotate-2 border-2 border-[#0b1326] shadow-[4px_4px_0_0_#bd00ff]">
            The only game that matters. Probably.
          </div>
        </header>

        {/* Local Error Alert */}
        {errorMsg && (
          <div className="bg-[#93000a] text-[#ffdad6] border-2 border-[#ffb4ab] px-4 py-2.5 rounded-xl text-center text-xs font-mono font-bold animate-scale-up shadow-lg">
            {errorMsg}
          </div>
        )}

        {/* Player Name Input Section */}
        <section className="flex flex-col gap-2 bg-[#171f33] p-5 rounded-xl border-4 border-[#2d3449] shadow-[0_8px_0_0_#131b2e] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
          <label className="text-sm font-bold text-[#d4c0d7] flex items-center gap-2" htmlFor="player-name">
            <span className="material-symbols-outlined text-[#00eefc]">person</span>
            WHO ARE YOU?
          </label>
          <input
            id="player-name"
            type="text"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            maxLength={16}
            className="w-full h-14 bg-[#0b1326] border-2 border-[#514255] rounded-lg px-4 font-bold text-xl text-[#dae2fd] placeholder:text-[#514255] focus:border-[#00eefc] focus:outline-none focus:shadow-[0_0_15px_rgba(0,238,252,0.4)] transition-all font-mono"
          />
        </section>

        {/* Join Game Section */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 bg-[#171f33] p-5 rounded-xl border-4 border-[#2d3449] shadow-[0_8px_0_0_#131b2e] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
            <label className="text-sm font-bold text-[#d4c0d7] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#bd00ff]">meeting_room</span>
              ROOM CODE (5 LETTERS)
            </label>
            <div className="flex gap-2 sm:gap-3 justify-between" id="room-code-container">
              {[0, 1, 2, 3, 4].map((index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  type="text"
                  maxLength={1}
                  value={codeDigits[index]}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  placeholder={['A', 'B', 'C', 'D', 'E'][index]}
                  className="code-input-box w-[18%] aspect-square bg-[#0b1326] border-none rounded-lg text-center font-mono text-2xl sm:text-3xl font-extrabold text-[#00eefc] uppercase placeholder:text-[#2d3449] focus:ring-0"
                />
              ))}
            </div>
          </div>

          <button
            id="join-game-btn"
            type="button"
            onClick={handleJoin}
            disabled={!isConnected}
            className="neo-button-primary w-full h-16 bg-[#bd00ff] text-white rounded-xl font-extrabold text-xl border-4 border-[#520071] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>JOIN GAME</span>
            <span className="material-symbols-outlined text-2xl">login</span>
          </button>
        </section>

        {/* Divider */}
        <div className="flex items-center gap-4 py-1">
          <div className="h-[2px] bg-[#2d3449] flex-grow"></div>
          <span className="font-mono text-xs text-[#9d8ba0] font-black uppercase tracking-widest">OR</span>
          <div className="h-[2px] bg-[#2d3449] flex-grow"></div>
        </div>

        {/* Host Game Section */}
        <section>
          <button
            id="host-game-btn"
            type="button"
            onClick={handleCreate}
            disabled={!isConnected}
            className="neo-button-secondary w-full h-16 bg-[#00eefc] text-[#00363a] rounded-xl font-extrabold text-xl border-4 border-[#004f54] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-2xl">add_circle</span>
            <span>HOST NEW GAME</span>
          </button>
        </section>
      </main>
    </div>
  );
}
