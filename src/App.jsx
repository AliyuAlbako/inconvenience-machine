import { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";

const darkModeResponses = [
  "I’m not ready.",
  "Maybe the real dark mode was inside you all along.",
  "You look fine in light mode.",
  "Dark mode is on a tea break.",
  "I asked the theme. It said no.",
  "Emotionally, this app is already dark.",
  "Dark mode requires emotional clearance.",
];

const badPasswords = [
  "password123",
  "qwertyuiop",
  "letmeinbro",
  "1234567890",
  "mybirthdaymaybe",
  "adminadmin",
  "ihopenobodyhacksthis",
  "supersecuretrustme",
];

const loadingMessages = [
  "Consulting village elders...",
  "Un-centering divs...",
  "Making UX worse...",
  "Checking if this is necessary... it is not.",
  "Warming up the nonsense engine...",
  "Shifting margins emotionally...",
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function GlassCard({ title, subtitle, children, className = "" }) {
  return (
    <section
      className={`rounded-3xl bg-white/90 p-5 shadow-xl border border-white/80 ${className}`}
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{subtitle}</p>
      {children}
    </section>
  );
}

export default function App() {
  const [chaosLevel, setChaosLevel] = useState(0);
  const [darkModeMessage, setDarkModeMessage] = useState(
    "Theme stability not guaranteed."
  );
  const [excusePrompt, setExcusePrompt] = useState("");
  const [generatedExcuse, setGeneratedExcuse] = useState(
    "Your ridiculous excuse will appear here."
  );
  const [badPassword, setBadPassword] = useState(
    "Click generate for a bad password."
  );
  const [buttonPosition, setButtonPosition] = useState({ top: 40, left: 40 });
  const [searchQuery, setSearchQuery] = useState("");
  const [searchReply, setSearchReply] = useState(
    "We found nothing, but with remarkable confidence."
  );
  const [nameValue, setNameValue] = useState("");
  const [isLoadingNonsense, setIsLoadingNonsense] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
  const [backendMode, setBackendMode] = useState("Checking nonsense engine...");
  const [toast, setToast] = useState("");
  const [decisionInput, setDecisionInput] = useState("");
  const [decisionResult, setDecisionResult] = useState(
    "Terrible advice will appear here."
  );

  const playgroundRef = useRef(null);

  const appStyles = useMemo(() => {
    const rotate = Math.min(chaosLevel * 1.4, 10);
    const scale = Math.max(1 - chaosLevel * 0.008, 0.93);
    const letterSpacing = Math.min(chaosLevel * 0.35, 4);
    const blur = Math.min(chaosLevel * 0.15, 1.8);

    return {
      transform: `rotate(${rotate}deg) scale(${scale})`,
      letterSpacing: `${letterSpacing}px`,
      filter: `blur(${blur}px)`,
    };
  }, [chaosLevel]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 1800);
  };

  const copyText = async (text, successMessage) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      showToast("Copy failed. Technology has feelings too.");
    }
  };

  const worsenThings = () => {
    setChaosLevel((prev) => prev + 1);

    document.body.classList.add("animate-shake");
    setTimeout(() => {
      document.body.classList.remove("animate-shake");
    }, 400);
  };

  const toggleEmotionalDarkMode = () => {
    setDarkModeMessage(randomItem(darkModeResponses));
  };

  const generateExcuse = async () => {
    try {
      setGeneratedExcuse("Generating professional irresponsibility...");

      const response = await fetch("/api/excuse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: excusePrompt || "I am late",
        }),
      });

      const data = await response.json();
      setGeneratedExcuse(data.text || "Reality malfunctioned temporarily.");
    } catch {
      setGeneratedExcuse("A mysterious breeze disrupted my timeline.");
    }
  };

  const ruinDecision = async () => {
    try {
      setDecisionResult("Ruining your future...");

      const res = await fetch("/api/decision", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          decision: decisionInput || "Should I do something responsible?",
        }),
      });

      const data = await res.json();
      setDecisionResult(data.text || "Do absolutely nothing.");
    } catch {
      setDecisionResult("Do absolutely nothing.");
    }
  };

  const generateBadPassword = () => {
    const starter = randomItem(badPasswords);
    const suffix = Math.random() > 0.5 ? "!" : "123";
    setBadPassword(`${starter}${suffix}`);
  };

  const moveButton = () => {
    const container = playgroundRef.current;
    if (!container) return;

    const maxLeft = Math.max(container.clientWidth - 150, 16);
    const maxTop = Math.max(container.clientHeight - 60, 16);

    setButtonPosition({
      left: Math.random() * maxLeft,
      top: Math.random() * maxTop,
    });
  };

  const doReverseSearch = async () => {
    try {
      setSearchReply("Searching less effectively...");

      const response = await fetch("/api/reverse-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: searchQuery || "something important",
        }),
      });

      const data = await response.json();
      setSearchReply(data.text || "No results. Confidence remains high.");
    } catch {
      setSearchReply("No results. We remain extremely confident.");
    }
  };

  const validationMessages = useMemo(() => {
    if (!nameValue.trim()) {
      return [
        "Error: A name is required, ideally one with dramatic backstory.",
        "Warning: Blank names reduce cinematic impact.",
        "Suggestion: Try an identity with sequel potential.",
      ];
    }

    return [
      `Error: "${nameValue}" has already appeared somewhere in human history.`,
      `Warning: "${nameValue}" is suspiciously name-shaped.`,
      `Suggestion: Consider a more award-winning version of "${nameValue}".`,
    ];
  }, [nameValue]);

  const runNonsenseLoader = () => {
    setIsLoadingNonsense(true);
    let count = 0;

    const interval = setInterval(() => {
      setLoadingMessage(randomItem(loadingMessages));
      count += 1;

      if (count >= 5) {
        clearInterval(interval);
        setIsLoadingNonsense(false);
        setLoadingMessage("Done. Nothing improved.");
      }
    }, 700);
  };

  const checkBackendHealth = async () => {
    try {
      const response = await fetch("/api/health");
      const data = await response.json();
      setBackendMode(data.mode || "Nonsense engine online.");
    } catch {
      setBackendMode("Backend unreachable. Chaos continues offline.");
    }
  };

  useEffect(() => {
    moveButton();
    checkBackendHealth();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-blue-100 p-4 md:p-8 overflow-hidden">
      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl bg-black text-white px-4 py-3 shadow-2xl text-sm font-semibold">
          {toast}
        </div>
      )}

      <div
        className="max-w-6xl mx-auto transition-all duration-500"
        style={appStyles}
      >
        <header className="text-center mb-8">
          <div className="inline-block px-4 py-2 rounded-full bg-black text-white text-xs md:text-sm mb-4 shadow">
            April Fools Challenge Entry
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-3">
            The Inconvenience Machine
          </h1>

          <p className="text-base md:text-xl max-w-3xl mx-auto text-gray-700">
            A premium collection of carefully engineered digital annoyances.
            It solves nothing, improves nothing, and proudly wastes your time.
          </p>

          <div className="mt-4 inline-block rounded-2xl bg-white/80 px-4 py-2 text-sm font-semibold text-gray-700 shadow">
            Backend Status: {backendMode}
          </div>
        </header>

        <section className="mb-8">
          <div className="rounded-3xl bg-white/80 backdrop-blur p-5 md:p-6 shadow-xl border border-white">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">Global Chaos Engine</h2>
                <p className="text-gray-600">
                  Every press makes the interface slightly worse.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="px-4 py-2 rounded-2xl bg-red-100 text-red-700 font-semibold">
                  Chaos Level: {chaosLevel}
                </div>

                <button
                  onClick={worsenThings}
                  className="px-5 py-3 rounded-2xl bg-black text-white font-bold shadow-lg hover:scale-105 transition"
                >
                  Make It Worse
                </button>

                <button
                  onClick={runNonsenseLoader}
                  className="px-5 py-3 rounded-2xl bg-indigo-600 text-white font-bold shadow-lg hover:scale-105 transition"
                >
                  Run Pointless Diagnostics
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-indigo-50 p-4 text-indigo-900 min-h-[70px] flex items-center">
              {loadingMessage}
            </div>
          </div>
        </section>

        <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <GlassCard
            title="Unclickable Button"
            subtitle="This button respects your curiosity but not your cursor."
          >
            <div
              ref={playgroundRef}
              className="relative h-64 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 overflow-hidden"
              onMouseMove={moveButton}
            >
              <button
                style={{
                  position: "absolute",
                  top: buttonPosition.top,
                  left: buttonPosition.left,
                }}
                onMouseEnter={moveButton}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold shadow transition"
              >
                Click Me Maybe
              </button>
            </div>
          </GlassCard>

          <GlassCard
            title="AI Excuse Generator"
            subtitle="For when accountability feels too direct."
          >
            <input
              type="text"
              value={excusePrompt}
              onChange={(e) => setExcusePrompt(e.target.value)}
              placeholder="Why are you late?"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-pink-300 mb-3"
            />

            <button
              onClick={generateExcuse}
              className="w-full px-4 py-3 rounded-2xl bg-pink-600 text-white font-bold mb-4"
            >
              Generate Ridiculous Excuse
            </button>

            <div className="rounded-2xl bg-pink-50 p-4 text-gray-800 min-h-[110px] mb-3">
              {generatedExcuse}
            </div>

            <button
              onClick={() =>
                copyText(generatedExcuse, "Excuse copied. Accountability avoided.")
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-pink-200 text-pink-700 font-bold"
            >
              Copy Excuse
            </button>
          </GlassCard>

          <GlassCard
            title="Decision Ruiner"
            subtitle="Because good decisions are overrated."
          >
            <input
              type="text"
              value={decisionInput}
              onChange={(e) => setDecisionInput(e.target.value)}
              placeholder="Should I do something responsible?"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 mb-3"
            />

            <button
              onClick={ruinDecision}
              className="w-full px-4 py-3 rounded-2xl bg-purple-600 text-white font-bold mb-4"
            >
              Ruin My Decision
            </button>

            <div className="rounded-2xl bg-purple-50 p-4 min-h-[110px] mb-3">
              {decisionResult}
            </div>

            <button
              onClick={() =>
                copyText(decisionResult, "Bad decision copied successfully.")
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-purple-200 text-purple-700 font-bold"
            >
              Copy Advice
            </button>
          </GlassCard>

          <GlassCard
            title="Emotionally Unstable Dark Mode"
            subtitle="This toggle has boundaries and trust issues."
          >
            <button
              onClick={toggleEmotionalDarkMode}
              className="w-full px-4 py-3 rounded-2xl bg-gray-900 text-white font-bold mb-4"
            >
              Request Dark Mode Respectfully
            </button>

            <div className="rounded-2xl bg-gray-100 p-4 min-h-[110px] flex items-center">
              <p className="text-gray-700">{darkModeMessage}</p>
            </div>
          </GlassCard>

          <GlassCard
            title="Bad Password Generator"
            subtitle="Weak security, strong confidence."
          >
            <button
              onClick={generateBadPassword}
              className="w-full px-4 py-3 rounded-2xl bg-green-600 text-white font-bold mb-4"
            >
              Generate Unsafe Password
            </button>

            <div className="rounded-2xl bg-green-50 p-4 break-all font-mono text-sm min-h-[110px] mb-3">
              {badPassword}
            </div>

            <button
              onClick={() =>
                copyText(badPassword, "Terrible password copied. Brave choice.")
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-green-200 text-green-700 font-bold"
            >
              Copy Password
            </button>
          </GlassCard>

          <GlassCard
            title="Reverse Search"
            subtitle="The more specific your question, the less we know."
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for literally anything"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 mb-3"
            />

            <button
              onClick={doReverseSearch}
              className="w-full px-4 py-3 rounded-2xl bg-yellow-500 text-black font-bold mb-4"
            >
              Search Less Effectively
            </button>

            <div className="rounded-2xl bg-yellow-50 p-4 min-h-[110px] mb-3">
              <p className="font-semibold">Top Result:</p>
              <p className="text-gray-700">{searchReply}</p>
            </div>

            <button
              onClick={() =>
                copyText(searchReply, "Search result copied. Accuracy not included.")
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-yellow-200 text-yellow-700 font-bold"
            >
              Copy Result
            </button>
          </GlassCard>

          <GlassCard
            title="Form Validation From Another Universe"
            subtitle="Normal validation is too mainstream."
          >
            <input
              type="text"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 mb-3"
            />

            <div className="space-y-2 text-sm">
              <div className="rounded-xl bg-red-50 text-red-700 p-3">
                {validationMessages[0]}
              </div>
              <div className="rounded-xl bg-orange-50 text-orange-700 p-3">
                {validationMessages[1]}
              </div>
              <div className="rounded-xl bg-blue-50 text-blue-700 p-3">
                {validationMessages[2]}
              </div>
            </div>
          </GlassCard>
        </main>

        <footer className="mt-10 text-center text-sm text-gray-600">
          Built with unnecessary effort for absolutely no good reason.
        </footer>
      </div>
    </div>
  );
}