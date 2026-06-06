import { useState, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const vocabData = [
  {
    word: "TAKE", emoji: "🤲", color: "#FF6B35", glow: "#FF6B3566",
    branches: [
      { phrase: "take a break", emoji: "🧘", pronunciation: "/teɪk ə breɪk/", stress: "TAKE a BREAK", meaning: "Rest for a while", example: "Let's take a break — we've been working for hours." },
      { phrase: "take a look", emoji: "👁️", pronunciation: "/teɪk ə lʊk/", stress: "take a LOOK", meaning: "Have a quick glance", example: "Can you take a look at my essay?" },
      { phrase: "take action", emoji: "⚔️", pronunciation: "/teɪk ˈækʃən/", stress: "take AC-tion", meaning: "Do something to solve a problem", example: "We must take action before it's too late." },
      { phrase: "take care of", emoji: "🫂", pronunciation: "/teɪk keər ɒv/", stress: "take CARE of", meaning: "Look after someone or something", example: "She takes care of her little brother every day." },
      { phrase: "take off", emoji: "✈️", pronunciation: "/teɪk ɒf/", stress: "take OFF", meaning: "Remove / (plane) leave the ground", example: "The plane takes off at 9 AM." },
      { phrase: "take part in", emoji: "🎭", pronunciation: "/teɪk pɑːt ɪn/", stress: "take PART in", meaning: "Participate in an activity", example: "All students should take part in the debate." },
      { phrase: "take notes", emoji: "📝", pronunciation: "/teɪk nəʊts/", stress: "take NOTES", meaning: "Write down important information", example: "Always take notes during lectures." },
    ],
  },
  {
    word: "MAKE", emoji: "🛠️", color: "#4ECDC4", glow: "#4ECDC466",
    branches: [
      { phrase: "make a decision", emoji: "🎯", pronunciation: "/meɪk ə dɪˈsɪʒən/", stress: "make a de-CI-sion", meaning: "Choose between options", example: "It's time to make a decision about your future." },
      { phrase: "make progress", emoji: "📈", pronunciation: "/meɪk ˈprəʊɡrəs/", stress: "make PRO-gress", meaning: "Move forward or improve", example: "You're making great progress with your English!" },
      { phrase: "make a mistake", emoji: "❌", pronunciation: "/meɪk ə mɪˈsteɪk/", stress: "make a mis-TAKE", meaning: "Do something wrong accidentally", example: "Don't be afraid to make mistakes when learning." },
      { phrase: "make friends", emoji: "👫", pronunciation: "/meɪk frendz/", stress: "make FRIENDS", meaning: "Form new friendships", example: "She easily makes friends wherever she goes." },
      { phrase: "make sense", emoji: "💡", pronunciation: "/meɪk sens/", stress: "make SENSE", meaning: "Be logical or understandable", example: "Does this explanation make sense to you?" },
      { phrase: "make up", emoji: "🤝", pronunciation: "/meɪk ʌp/", stress: "make UP", meaning: "Invent / reconcile after argument", example: "They argued but made up the next day." },
      { phrase: "make an effort", emoji: "💪", pronunciation: "/meɪk ən ˈefət/", stress: "make an EF-fort", meaning: "Try hard to do something", example: "Please make an effort to arrive on time." },
    ],
  },
  {
    word: "GET", emoji: "⚡", color: "#FFD93D", glow: "#FFD93D66",
    branches: [
      { phrase: "get along with", emoji: "🤜🤛", pronunciation: "/ɡet əˈlɒŋ wɪð/", stress: "get a-LONG with", meaning: "Have a good relationship with", example: "Do you get along with your colleagues?" },
      { phrase: "get rid of", emoji: "🗑️", pronunciation: "/ɡet rɪd ɒv/", stress: "get RID of", meaning: "Remove or eliminate something", example: "I need to get rid of these old books." },
      { phrase: "get over", emoji: "🌈", pronunciation: "/ɡet ˈəʊvər/", stress: "get O-ver", meaning: "Recover from something difficult", example: "It took months to get over the flu." },
      { phrase: "get in touch", emoji: "📱", pronunciation: "/ɡet ɪn tʌtʃ/", stress: "get in TOUCH", meaning: "Make contact with someone", example: "Get in touch with me if you need help." },
      { phrase: "get used to", emoji: "🌱", pronunciation: "/ɡet juːst tuː/", stress: "get USED to", meaning: "Become accustomed to something", example: "You'll get used to waking up early." },
      { phrase: "get carried away", emoji: "🎢", pronunciation: "/ɡet ˈkærid əˈweɪ/", stress: "get CAR-ried a-WAY", meaning: "Lose control due to excitement", example: "Don't get carried away — stay focused!" },
    ],
  },
  {
    word: "DO", emoji: "✅", color: "#A78BFA", glow: "#A78BFA66",
    branches: [
      { phrase: "do your best", emoji: "🏆", pronunciation: "/duː jɔː best/", stress: "do your BEST", meaning: "Try as hard as you can", example: "Just do your best and don't worry about the result." },
      { phrase: "do without", emoji: "🚫", pronunciation: "/duː wɪˈðaʊt/", stress: "do with-OUT", meaning: "Manage without something", example: "We can't do without clean water." },
      { phrase: "do harm", emoji: "☠️", pronunciation: "/duː hɑːm/", stress: "do HARM", meaning: "Cause damage or injury", example: "Pollution does serious harm to the environment." },
      { phrase: "do the dishes", emoji: "🍽️", pronunciation: "/duː ðə ˈdɪʃɪz/", stress: "do the DIS-hes", meaning: "Wash the plates and bowls", example: "Can you do the dishes after dinner?" },
      { phrase: "do research", emoji: "🔬", pronunciation: "/duː rɪˈsɜːtʃ/", stress: "do re-SEARCH", meaning: "Investigate a topic carefully", example: "Scientists do research to find new cures." },
      { phrase: "do a favour", emoji: "🎁", pronunciation: "/duː ə ˈfeɪvər/", stress: "do a FA-vour", meaning: "Do something helpful for someone", example: "Could you do me a favour and watch my bag?" },
    ],
  },
  {
    word: "GO", emoji: "🚀", color: "#F472B6", glow: "#F472B666",
    branches: [
      { phrase: "go ahead", emoji: "➡️", pronunciation: "/ɡəʊ əˈhed/", stress: "go a-HEAD", meaning: "Proceed or continue", example: "Go ahead — we're listening!" },
      { phrase: "go through", emoji: "🌊", pronunciation: "/ɡəʊ θruː/", stress: "go THROUGH", meaning: "Experience a difficult time", example: "She's going through a tough period." },
      { phrase: "go over", emoji: "🔄", pronunciation: "/ɡəʊ ˈəʊvər/", stress: "go O-ver", meaning: "Review or check something", example: "Let's go over the main points again." },
      { phrase: "go off", emoji: "⏰", pronunciation: "/ɡəʊ ɒf/", stress: "go OFF", meaning: "Explode or alarm sounds", example: "My alarm goes off at 6 every morning." },
      { phrase: "go viral", emoji: "🌐", pronunciation: "/ɡəʊ ˈvaɪərəl/", stress: "go VI-ral", meaning: "Spread rapidly online", example: "His video went viral overnight." },
      { phrase: "go out of your way", emoji: "🛤️", pronunciation: "/ɡəʊ aʊt əv jɔː weɪ/", stress: "go OUT of your WAY", meaning: "Make a special effort for someone", example: "She went out of her way to help us." },
    ],
  },
  {
    word: "LOOK", emoji: "🔍", color: "#34D399", glow: "#34D39966",
    branches: [
      { phrase: "look forward to", emoji: "🎉", pronunciation: "/lʊk ˈfɔːwəd tuː/", stress: "look FOR-ward to", meaning: "Feel excited about a future event", example: "I look forward to seeing you next week!" },
      { phrase: "look up", emoji: "📖", pronunciation: "/lʊk ʌp/", stress: "look UP", meaning: "Search for information", example: "Look up the word in the dictionary." },
      { phrase: "look after", emoji: "🏥", pronunciation: "/lʊk ˈɑːftər/", stress: "look AF-ter", meaning: "Take care of", example: "Can you look after my cat while I'm away?" },
      { phrase: "look into", emoji: "🔎", pronunciation: "/lʊk ˈɪntuː/", stress: "look IN-to", meaning: "Investigate or examine", example: "The police will look into the matter." },
      { phrase: "look out", emoji: "⚠️", pronunciation: "/lʊk aʊt/", stress: "look OUT", meaning: "Be careful / watch for danger", example: "Look out! There's a car coming!" },
      { phrase: "look down on", emoji: "😤", pronunciation: "/lʊk daʊn ɒn/", stress: "look DOWN on", meaning: "Consider inferior or less important", example: "Never look down on someone just because they're different." },
    ],
  },
  {
    word: "THINK", emoji: "🧠", color: "#60A5FA", glow: "#60A5FA66",
    branches: [
      { phrase: "think about", emoji: "💭", pronunciation: "/θɪŋk əˈbaʊt/", stress: "think a-BOUT", meaning: "Consider or reflect on", example: "I've been thinking about changing my career." },
      { phrase: "think over", emoji: "🪑", pronunciation: "/θɪŋk ˈəʊvər/", stress: "think O-ver", meaning: "Consider carefully before deciding", example: "Let me think it over before I give you my answer." },
      { phrase: "think outside the box", emoji: "📦", pronunciation: "/θɪŋk aʊtˈsaɪd ðə bɒks/", stress: "think out-SIDE the BOX", meaning: "Think in an original creative way", example: "We need to think outside the box to solve this problem." },
      { phrase: "think twice", emoji: "2️⃣", pronunciation: "/θɪŋk twaɪs/", stress: "think TWICE", meaning: "Reconsider before acting", example: "You should think twice before spending all your savings." },
      { phrase: "think highly of", emoji: "⭐", pronunciation: "/θɪŋk ˈhaɪli ɒv/", stress: "think HIGH-ly of", meaning: "Have a very good opinion of", example: "Her boss thinks highly of her work ethic." },
      { phrase: "think of", emoji: "💡", pronunciation: "/θɪŋk ɒv/", stress: "think OF", meaning: "Have an idea or remember", example: "I can't think of a better solution right now." },
    ],
  },
  {
    word: "GIVE", emoji: "🎁", color: "#FB923C", glow: "#FB923C66",
    branches: [
      { phrase: "give up", emoji: "🏳️", pronunciation: "/ɡɪv ʌp/", stress: "give UP", meaning: "Stop trying or quit a habit", example: "Never give up on your dreams!" },
      { phrase: "give in", emoji: "🙇", pronunciation: "/ɡɪv ɪn/", stress: "give IN", meaning: "Surrender or agree after resistance", example: "After hours of arguing, he finally gave in." },
      { phrase: "give away", emoji: "🎀", pronunciation: "/ɡɪv əˈweɪ/", stress: "give a-WAY", meaning: "Give something for free / reveal a secret", example: "Don't give away the ending of the movie!" },
      { phrase: "give rise to", emoji: "🌋", pronunciation: "/ɡɪv raɪz tuː/", stress: "give RISE to", meaning: "Cause something to happen", example: "The new law gave rise to many protests." },
      { phrase: "give someone a hand", emoji: "🙌", pronunciation: "/ɡɪv ˈsʌmwʌn ə hænd/", stress: "give some-one a HAND", meaning: "Help someone / applaud", example: "Can you give me a hand moving this sofa?" },
      { phrase: "give the benefit of the doubt", emoji: "⚖️", pronunciation: "/ɡɪv ðə ˈbenɪfɪt əv ðə daʊt/", stress: "give the BEN-e-fit of the DOUBT", meaning: "Trust despite some uncertainty", example: "I'll give him the benefit of the doubt this time." },
    ],
  },
  {
    word: "WORK", emoji: "💼", color: "#E879F9", glow: "#E879F966",
    branches: [
      { phrase: "work out", emoji: "🏋️", pronunciation: "/wɜːk aʊt/", stress: "work OUT", meaning: "Exercise / find a solution", example: "I work out at the gym three times a week." },
      { phrase: "work on", emoji: "🔧", pronunciation: "/wɜːk ɒn/", stress: "work ON", meaning: "Spend time improving something", example: "You need to work on your pronunciation." },
      { phrase: "work together", emoji: "🤝", pronunciation: "/wɜːk təˈɡeðər/", stress: "work to-GETH-er", meaning: "Collaborate as a group", example: "If we work together, we can finish faster." },
      { phrase: "work against", emoji: "⚡", pronunciation: "/wɜːk əˈɡenst/", stress: "work a-GAINST", meaning: "Create difficulties for someone", example: "Time is working against us — we must hurry." },
      { phrase: "work it out", emoji: "🧩", pronunciation: "/wɜːk ɪt aʊt/", stress: "work it OUT", meaning: "Solve a problem or argument", example: "I'm sure you two can work it out between yourselves." },
      { phrase: "work wonders", emoji: "✨", pronunciation: "/wɜːk ˈwʌndərz/", stress: "work WON-ders", meaning: "Produce surprisingly good results", example: "A good night's sleep can work wonders for your mood." },
    ],
  },
  {
    word: "COME", emoji: "🌀", color: "#F87171", glow: "#F8717166",
    branches: [
      { phrase: "come across", emoji: "🗺️", pronunciation: "/kʌm əˈkrɒs/", stress: "come a-CROSS", meaning: "Find unexpectedly / make an impression", example: "I came across an old photo of us." },
      { phrase: "come up with", emoji: "💡", pronunciation: "/kʌm ʌp wɪð/", stress: "come UP with", meaning: "Think of an idea or solution", example: "She came up with a brilliant plan." },
      { phrase: "come to terms with", emoji: "🕊️", pronunciation: "/kʌm tuː tɜːmz wɪð/", stress: "come to TERMS with", meaning: "Accept a difficult situation", example: "He came to terms with losing his job." },
      { phrase: "come out", emoji: "🌅", pronunciation: "/kʌm aʊt/", stress: "come OUT", meaning: "Be revealed / published / released", example: "The new album comes out next Friday." },
      { phrase: "come in handy", emoji: "🔑", pronunciation: "/kʌm ɪn ˈhændi/", stress: "come in HAN-dy", meaning: "Be useful at some point", example: "That map will come in handy later." },
      { phrase: "come to a conclusion", emoji: "🏁", pronunciation: "/kʌm tuː ə kənˈkluːʒən/", stress: "come to a con-CLU-sion", meaning: "Reach a final decision or judgement", example: "After debating, they came to a conclusion." },
    ],
  },
];

// ─── QUIZ HELPERS ────────────────────────────────────────────────────────────
function buildQuizPool() {
  const pool = [];
  vocabData.forEach((v) => {
    v.branches.forEach((b) => {
      pool.push({ ...b, word: v.word, color: v.color, glow: v.glow });
    });
  });
  return pool;
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeMCQ(item, pool) {
  const distractors = shuffle(pool.filter((p) => p.phrase !== item.phrase)).slice(0, 3);
  const options = shuffle([item, ...distractors]);
  return { item, options, type: "mcq" };
}

function makeFillIn(item) {
  const words = item.phrase.split(" ");
  const blankIdx = Math.floor(Math.random() * words.length);
  const blanked = words.map((w, i) => (i === blankIdx ? "___" : w)).join(" ");
  return { item, blanked, answer: words[blankIdx], blankIdx, type: "fill" };
}

function makeStress(item) {
  return { item, type: "stress" };
}

function generateQuiz(count = 10) {
  const pool = buildQuizPool();
  const selected = shuffle(pool).slice(0, count);
  return selected.map((item, i) => {
    const t = i % 3;
    if (t === 0) return makeMCQ(item, pool);
    if (t === 1) return makeFillIn(item);
    return makeStress(item);
  });
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function VocabTree() {
  const [mode, setMode] = useState("tree"); // "tree" | "quiz" | "results"
  const [activeWord, setActiveWord] = useState(null);
  const [activeBranch, setActiveBranch] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Quiz state
  const [quiz, setQuiz] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [fillValue, setFillValue] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);

  const startQuiz = useCallback(() => {
    const q = generateQuiz(10);
    setQuiz(q);
    setQIndex(0);
    setSelected(null);
    setFillValue("");
    setAnswered(false);
    setScore(0);
    setResults([]);
    setMode("quiz");
  }, []);

  const currentQ = quiz[qIndex];

  const submitAnswer = (ans) => {
    if (answered) return;
    setAnswered(true);
    let correct = false;
    if (currentQ.type === "mcq") {
      setSelected(ans);
      correct = ans.phrase === currentQ.item.phrase;
    } else if (currentQ.type === "fill") {
      correct = fillValue.trim().toLowerCase() === currentQ.answer.toLowerCase();
    } else {
      setSelected(ans);
      correct = ans === currentQ.item.stress;
    }
    if (correct) setScore((s) => s + 1);
    setResults((r) => [...r, { q: currentQ, correct, given: currentQ.type === "fill" ? fillValue : ans }]);
  };

  const nextQuestion = () => {
    if (qIndex + 1 >= quiz.length) {
      setMode("results");
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setFillValue("");
      setAnswered(false);
    }
  };

  const treeWord = vocabData.find((v) => v.word === activeWord);
  const filtered = vocabData.filter(
    (v) =>
      v.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.branches.some((b) => b.phrase.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // ─── HEADER ───────────────────────────────────────────────────────────────
  const Header = () => (
    <div style={{
      background: "linear-gradient(90deg,#0f0c29,#302b63,#24243e)",
      padding: "28px 20px 18px",
      textAlign: "center",
      position: "sticky", top: 0, zIndex: 100,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      backdropFilter: "blur(20px)",
    }}>
      <div style={{ fontSize: 30, marginBottom: 2 }}>🌳</div>
      <h1 style={{
        fontSize: "clamp(20px,5vw,32px)", fontWeight: 900, margin: "0 0 2px",
        background: "linear-gradient(90deg,#FF6B35,#FFD93D,#4ECDC4,#A78BFA,#F472B6)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      }}>Vocabulary Tree</h1>
      <p style={{ color: "#8888aa", fontSize: 12, margin: "0 0 14px" }}>
        {mode === "tree" ? "Tap a root · Explore branches · Master English" : mode === "quiz" ? `Question ${qIndex + 1} of ${quiz.length}` : "Quiz Complete!"}
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => { setMode("tree"); setActiveWord(null); }} style={tabBtn(mode === "tree")}>🌳 Tree</button>
        <button onClick={startQuiz} style={tabBtn(mode === "quiz" || mode === "results")}>🧠 Quiz Mode</button>
      </div>
    </div>
  );

  const tabBtn = (active) => ({
    background: active ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.04)",
    border: `1px solid ${active ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
    borderRadius: 30, padding: "7px 18px", color: active ? "#fff" : "#777",
    fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s",
  });

  // ─── QUIZ RENDER ──────────────────────────────────────────────────────────
  const renderQuiz = () => {
    if (!currentQ) return null;
    const { item, type } = currentQ;
    const accent = vocabData.find((v) => v.word === item.word)?.color || "#fff";

    return (
      <div style={{ maxWidth: 600, margin: "24px auto 0", padding: "0 16px" }}>
        {/* Progress bar */}
        <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 10, height: 6, marginBottom: 20, overflow: "hidden" }}>
          <div style={{ width: `${((qIndex) / quiz.length) * 100}%`, height: "100%", background: `linear-gradient(90deg,${accent},#fff)`, borderRadius: 10, transition: "width 0.4s" }} />
        </div>

        {/* Score badge */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 12, color: "#777" }}>
          <span>⭐ Score: <b style={{ color: "#FFD93D" }}>{score}</b></span>
          <span style={{ background: `${accent}22`, color: accent, borderRadius: 8, padding: "2px 10px", fontWeight: 700 }}>
            {item.word} — {item.emoji}
          </span>
        </div>

        {/* Question card */}
        <div style={{
          background: "rgba(20,20,40,0.9)", border: `1px solid ${accent}44`,
          borderRadius: 18, padding: "22px 20px", marginBottom: 16,
          boxShadow: `0 0 30px ${accent}22`,
        }}>
          {type === "mcq" && (
            <>
              <div style={{ fontSize: 11, color: "#666", letterSpacing: 2, marginBottom: 8 }}>MULTIPLE CHOICE</div>
              <div style={{ fontSize: 15, color: "#ccc", marginBottom: 6 }}>What does this phrase mean?</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: accent, marginBottom: 4 }}>{item.phrase}</div>
              <div style={{ fontSize: 28, textAlign: "center", margin: "12px 0" }}>{item.emoji}</div>
              <div style={{ fontStyle: "italic", color: "#666", fontSize: 12 }}>"{item.example}"</div>
            </>
          )}
          {type === "fill" && (
            <>
              <div style={{ fontSize: 11, color: "#666", letterSpacing: 2, marginBottom: 8 }}>FILL IN THE BLANK</div>
              <div style={{ fontSize: 15, color: "#ccc", marginBottom: 10 }}>Complete the phrase:</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: accent, marginBottom: 14, letterSpacing: 0.5 }}>{currentQ.blanked}</div>
              <div style={{ fontSize: 28, textAlign: "center", margin: "0 0 14px" }}>{item.emoji}</div>
              {!answered ? (
                <input
                  autoFocus
                  placeholder="Type the missing word…"
                  value={fillValue}
                  onChange={(e) => setFillValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitAnswer()}
                  style={{
                    width: "100%", background: "rgba(255,255,255,0.07)",
                    border: `1px solid ${accent}66`, borderRadius: 10,
                    padding: "10px 14px", color: "#fff", fontSize: 15, outline: "none",
                  }}
                />
              ) : (
                <div style={{
                  padding: "10px 14px", borderRadius: 10, textAlign: "center", fontWeight: 700,
                  background: results[results.length - 1]?.correct ? "#166534" : "#7f1d1d",
                  color: results[results.length - 1]?.correct ? "#86efac" : "#fca5a5",
                }}>
                  {results[results.length - 1]?.correct ? `✅ Correct! "${currentQ.answer}"` : `❌ Answer: "${currentQ.answer}"`}
                </div>
              )}
            </>
          )}
          {type === "stress" && (
            <>
              <div style={{ fontSize: 11, color: "#666", letterSpacing: 2, marginBottom: 8 }}>STRESS PATTERN</div>
              <div style={{ fontSize: 15, color: "#ccc", marginBottom: 6 }}>Which stress pattern is correct?</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: accent, marginBottom: 4 }}>{item.phrase}</div>
              <div style={{ fontSize: 28, textAlign: "center", margin: "12px 0" }}>{item.emoji}</div>
            </>
          )}
        </div>

        {/* MCQ Options */}
        {type === "mcq" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {currentQ.options.map((opt, i) => {
              const isCorrect = opt.phrase === item.phrase;
              const isPicked = selected?.phrase === opt.phrase;
              let bg = "rgba(255,255,255,0.05)";
              let border = "rgba(255,255,255,0.1)";
              let col = "#ccc";
              if (answered) {
                if (isCorrect) { bg = "#166534"; border = "#86efac"; col = "#86efac"; }
                else if (isPicked) { bg = "#7f1d1d"; border = "#fca5a5"; col = "#fca5a5"; }
              } else if (isPicked) { bg = `${accent}22`; border = accent; col = "#fff"; }
              return (
                <button key={i} onClick={() => submitAnswer(opt)} disabled={answered} style={{
                  background: bg, border: `1px solid ${border}`, borderRadius: 12,
                  padding: "12px 16px", color: col, textAlign: "left",
                  cursor: answered ? "default" : "pointer", fontSize: 14, fontWeight: 600,
                  transition: "all 0.2s", display: "flex", gap: 10, alignItems: "center",
                }}>
                  <span style={{ fontSize: 18 }}>{["A","B","C","D"][i]}</span>
                  {opt.meaning}
                </button>
              );
            })}
          </div>
        )}

        {/* Stress Options */}
        {type === "stress" && (() => {
          const correct = item.stress;
          const fakes = shuffle(
            buildQuizPool().filter((p) => p.stress !== correct).map((p) => p.stress)
          ).slice(0, 3);
          const opts = shuffle([correct, ...fakes]);
          return (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {opts.map((opt, i) => {
                const isCorrect = opt === correct;
                const isPicked = selected === opt;
                let bg = "rgba(255,255,255,0.05)", border = "rgba(255,255,255,0.1)", col = "#ccc";
                if (answered) {
                  if (isCorrect) { bg = "#166534"; border = "#86efac"; col = "#86efac"; }
                  else if (isPicked) { bg = "#7f1d1d"; border = "#fca5a5"; col = "#fca5a5"; }
                } else if (isPicked) { bg = `${accent}22`; border = accent; col = "#fff"; }
                return (
                  <button key={i} onClick={() => submitAnswer(opt)} disabled={answered} style={{
                    background: bg, border: `1px solid ${border}`, borderRadius: 12,
                    padding: "12px 16px", color: col, textAlign: "left",
                    cursor: answered ? "default" : "pointer", fontSize: 13, fontWeight: 700,
                    fontFamily: "monospace", transition: "all 0.2s",
                  }}>
                    {opt.split(" ").map((w, wi) => {
                      const stressed = w === w.toUpperCase() && w.length > 1;
                      return <span key={wi} style={{ marginRight: 6, fontWeight: stressed ? 900 : 400, fontSize: stressed ? 15 : 12, textDecoration: stressed ? "underline" : "none" }}>{w}</span>;
                    })}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {/* Fill submit */}
        {type === "fill" && !answered && (
          <button onClick={() => submitAnswer()} style={{
            width: "100%", marginTop: 12, padding: "12px", borderRadius: 12,
            background: `linear-gradient(135deg,${accent},${accent}88)`,
            border: "none", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer",
          }}>Check Answer ✓</button>
        )}

        {/* Next */}
        {answered && (
          <button onClick={nextQuestion} style={{
            width: "100%", marginTop: 14, padding: "13px", borderRadius: 12,
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            border: "none", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer",
          }}>
            {qIndex + 1 >= quiz.length ? "See Results 🏆" : "Next Question →"}
          </button>
        )}
      </div>
    );
  };

  // ─── RESULTS ──────────────────────────────────────────────────────────────
  const renderResults = () => {
    const pct = Math.round((score / quiz.length) * 100);
    const msg = pct >= 80 ? "🏆 Excellent!" : pct >= 60 ? "👍 Good job!" : pct >= 40 ? "📚 Keep studying!" : "💪 Don't give up!";
    return (
      <div style={{ maxWidth: 560, margin: "30px auto", padding: "0 16px" }}>
        <div style={{
          background: "rgba(20,20,40,0.95)", borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.1)", padding: "32px 24px", textAlign: "center", marginBottom: 20,
        }}>
          <div style={{ fontSize: 60, marginBottom: 8 }}>{msg.split(" ")[0]}</div>
          <div style={{ fontSize: 22, fontWeight: 900, marginBottom: 4, color: "#fff" }}>{msg.slice(2)}</div>
          <div style={{ fontSize: 48, fontWeight: 900, color: pct >= 70 ? "#34D399" : pct >= 40 ? "#FFD93D" : "#F87171", margin: "12px 0" }}>{score}/{quiz.length}</div>
          <div style={{ fontSize: 14, color: "#888" }}>{pct}% correct</div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={startQuiz} style={{
              background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none",
              borderRadius: 12, padding: "10px 24px", color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer",
            }}>🔄 Try Again</button>
            <button onClick={() => setMode("tree")} style={{
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 12, padding: "10px 24px", color: "#ccc", fontWeight: 700, fontSize: 14, cursor: "pointer",
            }}>🌳 Back to Tree</button>
          </div>
        </div>
        {/* Review list */}
        <div style={{ fontSize: 12, color: "#666", marginBottom: 10, textAlign: "center", letterSpacing: 1 }}>REVIEW</div>
        {results.map((r, i) => (
          <div key={i} style={{
            background: r.correct ? "rgba(22,101,52,0.3)" : "rgba(127,29,29,0.3)",
            border: `1px solid ${r.correct ? "#166534" : "#7f1d1d"}`,
            borderRadius: 12, padding: "10px 14px", marginBottom: 8,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ fontSize: 18 }}>{r.correct ? "✅" : "❌"}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: r.correct ? "#86efac" : "#fca5a5" }}>{r.q.item.phrase}</div>
              <div style={{ fontSize: 11, color: "#888" }}>{r.q.item.meaning}</div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // ─── TREE RENDER ──────────────────────────────────────────────────────────
  const renderTree = () => (
    <>
      <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "20px 16px 8px", justifyContent: "center", flexWrap: "wrap" }}>
        <input
          placeholder="🔍 Search…"
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setActiveWord(null); }}
          style={{
            background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 30, padding: "8px 18px", color: "#fff", fontSize: 13,
            width: "min(300px,90%)", outline: "none", marginBottom: 8,
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 16px 8px", justifyContent: "center", flexWrap: "wrap" }}>
        {filtered.map((v) => (
          <button key={v.word} onClick={() => { setActiveWord(activeWord === v.word ? null : v.word); setActiveBranch(null); }} style={{
            background: activeWord === v.word ? `${v.color}22` : "rgba(255,255,255,0.04)",
            border: `2px solid ${activeWord === v.word ? v.color : "rgba(255,255,255,0.08)"}`,
            borderRadius: 18, padding: "10px 20px", color: activeWord === v.word ? v.color : "#888",
            fontWeight: 800, fontSize: 16, cursor: "pointer", letterSpacing: 1.5, transition: "all 0.2s",
            boxShadow: activeWord === v.word ? `0 0 18px ${v.glow}` : "none",
            transform: activeWord === v.word ? "scale(1.07)" : "scale(1)",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <span style={{ fontSize: 18 }}>{v.emoji}</span>{v.word}
          </button>
        ))}
      </div>

      {treeWord && (
        <div style={{ maxWidth: 680, margin: "20px auto 0", padding: "0 14px" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 12, marginBottom: 16,
            padding: "14px 18px", background: `${treeWord.color}18`, borderRadius: 14,
            border: `1px solid ${treeWord.color}44`, boxShadow: `0 0 24px ${treeWord.glow}`,
          }}>
            <span style={{ fontSize: 36 }}>{treeWord.emoji}</span>
            <div>
              <div style={{ fontSize: 26, fontWeight: 900, color: treeWord.color, letterSpacing: 3 }}>{treeWord.word}</div>
              <div style={{ color: "#666", fontSize: 11 }}>{treeWord.branches.length} collocations — tap to expand</div>
            </div>
          </div>
          <div style={{ position: "relative", paddingLeft: 22 }}>
            <div style={{ position: "absolute", left: 9, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom,${treeWord.color},transparent)`, borderRadius: 2 }} />
            {treeWord.branches.map((b, i) => {
              const isOpen = activeBranch === i;
              return (
                <div key={i} style={{ marginBottom: 9 }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div style={{ width: 26, height: 2, background: `${treeWord.color}99`, flexShrink: 0 }} />
                    <button onClick={() => setActiveBranch(isOpen ? null : i)} style={{
                      flex: 1, background: isOpen ? `${treeWord.color}18` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${isOpen ? treeWord.color + "55" : "rgba(255,255,255,0.07)"}`,
                      borderRadius: 11, padding: "11px 14px", color: "#fff", textAlign: "left",
                      cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center",
                      gap: 10, boxShadow: isOpen ? `0 4px 16px ${treeWord.glow}` : "none",
                    }}>
                      <span style={{ fontSize: 20, flexShrink: 0 }}>{b.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: isOpen ? treeWord.color : "#ddd" }}>{b.phrase}</div>
                        <div style={{ fontSize: 11, color: "#555", marginTop: 1 }}>{b.meaning}</div>
                      </div>
                      <span style={{ fontSize: 11, color: treeWord.color, transform: isOpen ? "rotate(90deg)" : "none", transition: "0.2s", flexShrink: 0 }}>▶</span>
                    </button>
                  </div>
                  {isOpen && (
                    <div style={{
                      marginLeft: 28, marginTop: 7, background: "rgba(10,10,28,0.85)",
                      border: `1px solid ${treeWord.color}2a`, borderRadius: 13, padding: "16px 18px",
                      animation: "fadeIn 0.18s ease",
                    }}>
                      <div style={{ fontSize: 44, textAlign: "center", marginBottom: 10 }}>{b.emoji}</div>
                      {[
                        { icon: "🔊", label: "PRONUNCIATION", content: <span style={{ fontFamily: "monospace", color: "#fff", fontSize: 13 }}>{b.pronunciation}</span> },
                        { icon: "🎵", label: "STRESS", content: <span>{b.stress.split(" ").map((w, wi) => { const s = w === w.toUpperCase() && w.length > 1; return <span key={wi} style={{ marginRight: 5, fontWeight: s ? 900 : 400, fontSize: s ? 14 : 11, color: s ? "#fff" : "#666", textDecoration: s ? "underline" : "none", textUnderlineOffset: 3 }}>{w}</span>; })}</span> },
                        { icon: "💡", label: "MEANING", content: <span style={{ color: "#ddd", fontSize: 13 }}>{b.meaning}</span> },
                      ].map(({ icon, label, content }, ri) => (
                        <div key={ri} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "7px 12px", marginBottom: 8, display: "flex", gap: 8, alignItems: "flex-start" }}>
                          <span style={{ fontSize: 15 }}>{icon}</span>
                          <div><div style={{ fontSize: 10, color: "#666", marginBottom: 2 }}>{label}</div>{content}</div>
                        </div>
                      ))}
                      <div style={{ background: `${treeWord.color}0f`, border: `1px dashed ${treeWord.color}33`, borderRadius: 8, padding: "9px 12px", display: "flex", gap: 8 }}>
                        <span style={{ fontSize: 15 }}>💬</span>
                        <div>
                          <div style={{ fontSize: 10, color: "#666", marginBottom: 3 }}>EXAMPLE</div>
                          <div style={{ color: "#d0d0f0", fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}>
                            {b.example.split(b.phrase).map((part, pi, arr) => (
                              <span key={pi}>{part}{pi < arr.length - 1 && <span style={{ color: treeWord.color, fontWeight: 800, fontStyle: "normal", background: `${treeWord.color}22`, borderRadius: 4, padding: "0 3px" }}>{b.phrase}</span>}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!activeWord && !searchTerm && (
        <div style={{ textAlign: "center", marginTop: 40, padding: "0 20px" }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🌳</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#555" }}>Choose a root word above</div>
          <div style={{ fontSize: 12, color: "#3a3a5a", marginTop: 6 }}>10 root words · 60+ collocations</div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
            {vocabData.map((v) => (
              <div key={v.word} style={{ background: `${v.color}14`, border: `1px solid ${v.color}28`, borderRadius: 9, padding: "5px 12px", color: v.color, fontSize: 11, fontWeight: 700 }}>
                {v.emoji} {v.word} ({v.branches.length})
              </div>
            ))}
          </div>
          <button onClick={startQuiz} style={{
            marginTop: 28, background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            border: "none", borderRadius: 14, padding: "13px 32px",
            color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer",
            boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
          }}>🧠 Start Quiz Now</button>
        </div>
      )}
    </>
  );

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0f0c29 0%,#1a1a2e 40%,#16213e 100%)", fontFamily: "'Segoe UI',sans-serif", color: "#fff", paddingBottom: 60 }}>
      <Header />
      {mode === "tree" && renderTree()}
      {mode === "quiz" && renderQuiz()}
      {mode === "results" && renderResults()}
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(-5px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing:border-box; }
        input::placeholder { color:#444; }
        button { font-family:inherit; }
        ::-webkit-scrollbar { display:none; }
      `}</style>
    </div>
  );
}
