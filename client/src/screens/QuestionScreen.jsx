import { useState } from 'react';
import TopAppBar from '../components/TopAppBar.jsx';

const SAMPLE_QUESTIONS = [
  'The one who is most likely to sleep through an exam',
  'The one who always carries the group project',
  'The one who survives exclusively on caffeine and instant noodles',
  'The one who is always 20 minutes late to a 9 AM',
  'The one with the most unhinged sleep schedule',
  'The one who causes the most chaos in the group chat',
  'The one who starts studying 2 hours before the final',
  'The one who spends their entire food budget on iced coffee',
  'The one who asks the professor a question at 4:59 PM',
  'The one who has changed their major 3 times'
];

export default function QuestionScreen({ room, playerId, onLeave, onSubmitQuestion }) {
  const isAsker = room.askerId === playerId;
  const askerName = room.askerName || 'Someone';

  const [questionText, setQuestionText] = useState('The one who ');
  const [trait, setTrait] = useState('POSITIVE');
  const [errorMsg, setErrorMsg] = useState('');

  const handleRandomize = () => {
    const randomQ = SAMPLE_QUESTIONS[Math.floor(Math.random() * SAMPLE_QUESTIONS.length)];
    setQuestionText(randomQ);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let cleaned = questionText.trim();
    if (!cleaned || cleaned.toLowerCase() === 'the one' || cleaned.toLowerCase() === 'the one who') {
      setErrorMsg('Please finish writing your question first!');
      setTimeout(() => setErrorMsg(''), 3000);
      return;
    }

    // Ensure it starts with "The one "
    if (!/^the\s+one\b/i.test(cleaned)) {
      cleaned = `The one ${cleaned}`;
    }

    onSubmitQuestion(cleaned, trait);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1326] relative overflow-x-hidden bg-pattern">
      <TopAppBar
        onLeave={onLeave}
        roomCode={room.code}
        currentRound={room.currentRound}
        totalRounds={room.totalRounds}
        playerName={room.players.find(p => p.id === playerId)?.name}
      />

      <main className="flex-1 w-full max-w-[600px] mx-auto px-4 py-8 flex flex-col justify-start relative">
        {isAsker ? (
          /* ========================================== */
          /* ASKER VIEW */
          /* ========================================== */
          <div className="w-full flex flex-col gap-6 flex-1 animate-scale-up">
            <header className="text-center mt-2">
              <div className="inline-block px-4 py-1 rounded-full bg-[#00eefc]/15 text-[#00eefc] font-mono text-xs font-bold mb-3 border border-[#00eefc]/40 uppercase tracking-wider">
                ROUND {room.currentRound} of {room.totalRounds} • QUESTION DRAFT
              </div>
              <h1 className="font-extrabold text-4xl sm:text-5xl text-[#ecb2ff] uppercase tracking-tighter italic glow-purple w-fit mx-auto px-6 py-2 bg-[#0b1326] rounded-xl border-4 border-[#2d3449] shadow-[0_4px_0_0_rgba(45,52,73,1)]">
                YOUR TURN
              </h1>
              <p className="text-sm font-medium text-[#d4c0d7] mt-3">
                Draft the prompt to identify <em>"The One"</em> in the room.
              </p>
            </header>

            {errorMsg && (
              <div className="bg-[#93000a] text-[#ffdad6] border-2 border-[#ffb4ab] px-4 py-2 rounded-xl text-center text-xs font-mono font-bold animate-scale-up">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5 mt-2">
              {/* Question Textarea */}
              <div className="w-full relative">
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-mono font-bold text-[#00eefc] uppercase tracking-wider flex items-center gap-1.5" htmlFor="question-input">
                    <span className="material-symbols-outlined text-sm">edit_note</span>
                    THE PROMPT
                  </label>
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="text-xs font-mono text-[#ffb1c3] hover:text-[#e7006e] underline flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">casino</span>
                    Random Idea
                  </button>
                </div>

                <div className="relative">
                  <textarea
                    id="question-input"
                    rows={3}
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    placeholder="The one who is most likely to sleep through an exam"
                    className="w-full bg-[#131b2e] text-[#dae2fd] font-bold text-lg rounded-xl p-4 border-4 border-[#2d3449] focus:border-[#00eefc] focus:outline-none focus:shadow-[0_0_15px_rgba(0,238,252,0.3)] resize-none transition-colors shadow-inner placeholder:text-[#514255] placeholder:font-normal font-sans leading-relaxed"
                  />
                </div>
              </div>

              {/* Trait Classification */}
              <div className="w-full">
                <h2 className="font-mono text-xs font-bold text-[#d4c0d7] mb-2 text-center tracking-widest uppercase">
                  TRAIT CLASSIFICATION
                </h2>
                <div className="grid grid-cols-2 gap-3 w-full h-20">
                  {/* Positive Button */}
                  <button
                    type="button"
                    onClick={() => setTrait('POSITIVE')}
                    className={`rounded-xl flex flex-col items-center justify-center gap-1 border-4 transition-all cursor-pointer ${
                      trait === 'POSITIVE'
                        ? 'bg-[#171f33] border-[#00eefc] shadow-[0_0_15px_rgba(0,238,252,0.4)] text-[#00eefc]'
                        : 'bg-[#171f33] border-[#2d3449] text-[#9d8ba0] hover:border-[#514255]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">add_circle</span>
                    <span className="font-mono text-xs font-bold">POSITIVE (+1000)</span>
                  </button>

                  {/* Negative Button */}
                  <button
                    type="button"
                    onClick={() => setTrait('NEGATIVE')}
                    className={`rounded-xl flex flex-col items-center justify-center gap-1 border-4 transition-all cursor-pointer ${
                      trait === 'NEGATIVE'
                        ? 'bg-[#171f33] border-[#bd00ff] shadow-[0_0_15px_rgba(189,0,255,0.4)] text-[#bd00ff]'
                        : 'bg-[#171f33] border-[#2d3449] text-[#9d8ba0] hover:border-[#514255]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">remove_circle</span>
                    <span className="font-mono text-xs font-bold">NEGATIVE (-1000)</span>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-4 pt-2">
                <button
                  type="submit"
                  className="neo-button-primary w-full h-18 bg-[#bd00ff] text-white font-extrabold text-2xl rounded-xl border-4 border-[#74009f] flex items-center justify-center gap-3 uppercase cursor-pointer"
                >
                  <span>SUBMIT</span>
                  <span className="material-symbols-outlined text-3xl">send</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* ========================================== */
          /* WAITING VIEW */
          /* ========================================== */
          <div className="w-full flex flex-col items-center justify-center flex-1 my-auto animate-scale-up py-8">
            <div className="relative flex items-center justify-center mb-10">
              {/* Glowing rings */}
              <div className="absolute inset-0 rounded-full border-2 border-[#00eefc] opacity-20 scale-150 animate-ping"></div>
              <div className="absolute inset-0 rounded-full border-4 border-[#bd00ff] opacity-40 scale-110 animate-pulse"></div>
              <div className="loading-ring shadow-[0_0_30px_rgba(0,238,252,0.5),0_0_30px_rgba(189,0,255,0.5)]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-[#dae2fd] animate-pulse">
                  hourglass_empty
                </span>
              </div>
            </div>

            <div className="text-center max-w-sm px-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#222a3d] border-2 border-[#2d3449] mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00eefc] animate-ping"></div>
                <span className="font-mono text-xs text-[#d4c0d7] font-bold tracking-widest uppercase">
                  WAITING FOR ASKER
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#dae2fd] leading-snug">
                <span className="text-[#ecb2ff] glow-purple font-black">{askerName}</span> is cooking up a question...
              </h2>
              <p className="text-sm text-[#d4c0d7] mt-5 bg-[#131b2e] p-4 rounded-xl border border-[#2d3449] italic shadow-inner">
                "Prepare your defenses. Loyalty is about to be tested."
              </p>
            </div>

            {/* Glowing animated progress bar */}
            <div className="w-full max-w-xs mt-10 h-3 bg-[#060e20] rounded-full overflow-hidden border-2 border-[#2d3449]">
              <div className="h-full bg-gradient-to-r from-[#bd00ff] to-[#00eefc] rounded-full w-3/4 relative overflow-hidden">
                <div className="absolute top-0 right-0 bottom-0 w-12 bg-white/30 blur-[2px] animate-glint"></div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
