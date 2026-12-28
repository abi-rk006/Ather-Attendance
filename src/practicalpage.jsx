import { useEffect, useState } from "react";

/**
 * PracticalPage (/demo)
 * Interactive guide to useState & useEffect from Beginner to Expert,
 * plus tabs for the Tailwind Width Playground and Navbar & Props Playground.
 */
export default function PracticalPage() {
  // Tab state itself uses useState! Defaults to the hooks guide.
  const [activeTab, setActiveTab] = useState("hooks");

  return (
    <div className="min-h-screen p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      <header className="space-y-4 border-b border-gray-300 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold font-oswald text-crimson">
              React Practical Playground
            </h1>
            <p className="text-sm text-gray-600">
              Read the comments inside <span className="font-mono">practicalpage.jsx</span> alongside interacting with each card below.
            </p>
          </div>

          <div className="flex gap-2 bg-white/60 p-1 rounded-xl border border-gray-300">
            <button
              onClick={() => setActiveTab("hooks")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${activeTab === "hooks"
                ? "bg-crimson text-white"
                : "text-gray-700 hover:bg-white"
                }`}
            >
              useState &amp; useEffect
            </button>
            <button
              onClick={() => setActiveTab("widths")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${activeTab === "widths"
                ? "bg-crimson text-white"
                : "text-gray-700 hover:bg-white"
                }`}
            >
              Width Playground
            </button>
            <button
              onClick={() => setActiveTab("navbar")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${activeTab === "navbar"
                ? "bg-crimson text-white"
                : "text-gray-700 hover:bg-white"
                }`}
            >
              Navbar &amp; Props
            </button>
          </div>
        </div>
      </header>

      {activeTab === "hooks" && <HooksMasteryGuide />}
      {activeTab === "widths" && <WidthPlayground />}
      {activeTab === "navbar" && <NavbarPlayground />}
    </div>
  );
}

/* ============================================================================
   PART 1: useState & useEffect (BEGINNER -> EXPERT)
   ============================================================================ */
function HooksMasteryGuide() {
  return (
    <div className="space-y-12">
      <BeginnerStateSection />
      <IntermediateStateSection />
      <IntermediateEffectSection />
      <ExpertHooksSection />
    </div>
  );
}

/* ----------------------------------------------------------------------------
   LEVEL 1 — BEGINNER: Basic useState (number, boolean, string)
   Rule: State holds data that changes over time and triggers a UI re-render.
   ---------------------------------------------------------------------------- */
function BeginnerStateSection() {
  // 1a. Number state
  const [count, setCount] = useState(0);

  // 1b. Boolean state (great for popups, modals, dropdowns)
  const [showInfo, setShowInfo] = useState(false);

  // 1c. String state (controlled input)
  const [studentName, setStudentName] = useState("");

  return (
    <section className="space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-crimson">
          Level 1 • Beginner
        </span>
        <h2 className="text-2xl font-semibold">
          useState Basics: Primitives &amp; Re-rendering
        </h2>
        <p className="text-sm text-gray-600">
          Calling the setter function schedules a new render with the updated value. Never modify state variables directly (like <span className="font-mono">count = 5</span>)—React wouldn&apos;t know to update the screen.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Number State */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">1A. Number State (Counter)</h3>
          <p className="text-3xl font-bold text-crimson">{count}</p>
          <div className="flex gap-2">
            <button
              onClick={() => setCount(count - 1)}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm"
            >
              -1
            </button>
            <button
              onClick={() => setCount(count + 1)}
              className="px-3 py-1 rounded bg-crimson text-white hover:bg-crimson/80 text-sm"
            >
              +1
            </button>
            <button
              onClick={() => setCount(0)}
              className="px-3 py-1 rounded border border-gray-300 text-sm"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Boolean State */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">1B. Boolean Toggle (Popup Pattern)</h3>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="px-3 py-1.5 rounded bg-ink text-white text-sm"
          >
            {showInfo ? "Hide Details" : "Show Details"}
          </button>
          {/* Conditional rendering with && */}
          {showInfo && (
            <div className="p-2.5 bg-crimson/10 border border-crimson/30 rounded-lg text-xs text-gray-700">
              This is the exact pattern you can use on your LandingPage feature cards!
            </div>
          )}
        </div>

        {/* String State (Controlled Input) */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">1C. String State (Controlled Input)</h3>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Type student name..."
            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
          />
          <p className="text-xs text-gray-600">
            Hello, <span className="font-semibold">{studentName || "Guest"}</span> ({studentName.length} chars)
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   LEVEL 2 — INTERMEDIATE: Functional Updates, Immutable Arrays/Objects, Derived State
   ---------------------------------------------------------------------------- */
function IntermediateStateSection() {
  const [score, setScore] = useState(0);

  // Array of objects in state (always replace with a new array, never .push())
  const [subjects, setSubjects] = useState([
    { id: 1, name: "BDA", present: true },
    { id: 2, name: "DC", present: false },
    { id: 3, name: "OS", present: true },
  ]);
  const [newSubject, setNewSubject] = useState("");

  // DERIVED STATE: Do NOT create another useState + useEffect for totals!
  // Compute them directly during render from `subjects`.
  const presentCount = subjects.filter((s) => s.present).length;
  const percentage =
    subjects.length === 0 ? 0 : Math.round((presentCount / subjects.length) * 100);

  // Stale snapshot demo vs Functional updater
  function addThreeBroken() {
    // All 3 read the SAME `score` from the current render! Result: only +1.
    setScore(score + 1);
    setScore(score + 1);
    setScore(score + 1);
  }

  function addThreeCorrect() {
    // `prev => prev + 1` always reads the latest queued value. Result: +3.
    setScore((prev) => prev + 1);
    setScore((prev) => prev + 1);
    setScore((prev) => prev + 1);
  }

  function toggleSubject(id) {
    setSubjects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, present: !item.present } : item
      )
    );
  }

  function addSubject(e) {
    e.preventDefault();
    const trimmed = newSubject.trim();
    if (!trimmed) return;

    setSubjects((prev) => [
      ...prev,
      { id: Date.now(), name: trimmed, present: true },
    ]);
    setNewSubject("");
  }

  return (
    <section className="space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-crimson">
          Level 2 • Intermediate
        </span>
        <h2 className="text-2xl font-semibold">
          Functional Updates, Immutable Arrays &amp; Derived State
        </h2>
        <p className="text-sm text-gray-600">
          When new state depends on old state, pass an updater function <span className="font-mono">(prev =&gt; ...)</span>. For arrays/objects, create copies with spread, <span className="font-mono">.map()</span>, and <span className="font-mono">.filter()</span>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Stale Snapshot vs Functional Updater */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">2A. Why Functional Updates Matter</h3>
          <p className="text-2xl font-bold text-crimson">Score: {score}</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={addThreeBroken}
              className="px-3 py-1.5 rounded bg-amber-200 hover:bg-amber-300 text-xs font-medium"
            >
              Call setScore(score + 1) x3 → adds +1
            </button>
            <button
              onClick={addThreeCorrect}
              className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium"
            >
              Call setScore(prev =&gt; prev + 1) x3 → adds +3
            </button>
          </div>
          <p className="text-xs text-gray-600">
            React batches updates inside one click handler. Without <span className="font-mono">prev =&gt;</span>, every call sees the same frozen render value.
          </p>
        </div>

        {/* Immutable Array + Derived State */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">2B. Attendance List + Derived %</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-crimson/15 text-crimson">
              {presentCount}/{subjects.length} ({percentage}%)
            </span>
          </div>

          <form onSubmit={addSubject} className="flex gap-2">
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Add subject (e.g. DBMS)..."
              className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm bg-white"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-crimson text-white text-sm"
            >
              Add
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {subjects.map((sub) => (
              <button
                key={sub.id}
                onClick={() => toggleSubject(sub.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition ${sub.present
                  ? "bg-emerald-100 border-emerald-400 text-emerald-800"
                  : "bg-red-100 border-red-300 text-red-800"
                  }`}
              >
                {sub.name}: {sub.present ? "Present" : "Absent"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   LEVEL 3 — INTERMEDIATE / ADVANCED: useEffect Dependency Array & Cleanup
   Rule: useEffect synchronizes React with an external system (timers, DOM, storage, APIs).
   ---------------------------------------------------------------------------- */
function IntermediateEffectSection() {
  // Lazy initializer: function runs ONLY on the first render (good for localStorage)
  const [tabTitle, setTabTitle] = useState(() => {
    return localStorage.getItem("demo_tab_title") || "Ather Attendance";
  });

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth);

  // 3A. Dependency array [tabTitle]: runs on mount AND whenever tabTitle changes.
  useEffect(() => {
    document.title = tabTitle || "Ather Attendance";
    localStorage.setItem("demo_tab_title", tabTitle);

    // Optional cleanup restores default title when this component unmounts
    return () => {
      document.title = "Ather Attendance";
    };
  }, [tabTitle]);

  // 3B. Cleanup with Timer: starts/stops interval cleanly based on `isRunning`.
  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // CLEANUP FUNCTION: runs before the next effect or when component unmounts.
    // Without this, intervals stack up and leak memory!
    return () => clearInterval(timerId);
  }, [isRunning]);

  // 3C. Empty dependency array []: runs ONCE on mount (plus StrictMode dev check).
  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-crimson">
          Level 3 • Intermediate → Advanced
        </span>
        <h2 className="text-2xl font-semibold">
          useEffect: Dependency Arrays &amp; Cleanup Functions
        </h2>
        <p className="text-sm text-gray-600">
          Dependency array rules: <span className="font-mono">[]</span> = once on mount, <span className="font-mono">[a, b]</span> = whenever <span className="font-mono">a</span> or <span className="font-mono">b</span> changes, omitted = after every render. Always return a cleanup function for timers and listeners.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Sync to Browser Tab + localStorage */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">3A. Effect with [tabTitle]</h3>
          <input
            type="text"
            value={tabTitle}
            onChange={(e) => setTabTitle(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
          />
          <p className="text-xs text-gray-600">
            Look at your browser tab title above—and reload the page to see <span className="font-mono">localStorage</span> remember it!
          </p>
        </div>

        {/* Interval + Cleanup */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">3B. Effect Cleanup (Timer)</h3>
          <p className="text-3xl font-mono font-bold text-crimson">{seconds}s</p>
          <div className="flex gap-2">
            <button
              onClick={() => setIsRunning((prev) => !prev)}
              className="px-3 py-1 rounded bg-crimson text-white text-sm"
            >
              {isRunning ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setSeconds(0);
              }}
              className="px-3 py-1 rounded border border-gray-300 text-sm"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Mount-only [] listener */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <h3 className="font-semibold">3C. Mount-Only [] Listener</h3>
          <p className="text-2xl font-mono font-bold">{windowWidth}px</p>
          <p className="text-xs text-gray-600">
            Attached once with <span className="font-mono">[]</span> and removed in cleanup on unmount. Resize the window to watch it update.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
   LEVEL 4 — EXPERT: Debounced Async Fetch, Race Condition Prevention, Anti-Patterns
   This is the exact pattern you'll use when calling your FastAPI backend!
   ---------------------------------------------------------------------------- */
const MOCK_FASTAPI_RECORDS = [
  { id: 1, student: "Arun", subject: "BDA", attendance: "82%" },
  { id: 2, student: "Divya", subject: "DC", attendance: "91%" },
  { id: 3, student: "Karthik", subject: "OS", attendance: "68%" },
  { id: 4, student: "Meera", subject: "BDA", attendance: "75%" },
  { id: 5, student: "Surya", subject: "DBMS", attendance: "88%" },
];

function ExpertHooksSection() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(MOCK_FASTAPI_RECORDS);
  const [loading, setLoading] = useState(false);
  const [statusLog, setStatusLog] = useState("Idle — type to simulate a FastAPI query");

  function handleQueryChange(e) {
    const nextQuery = e.target.value;
    setQuery(nextQuery);
    // Update immediate UI feedback in the event handler, NOT synchronously inside useEffect!
    setLoading(true);
    setStatusLog(`Waiting 400ms debounce for "${nextQuery || "all"}"...`);
  }

  useEffect(() => {
    // 1. Race condition guard: if the user types again before this request finishes,
    //    the cleanup flips `ignore = true` (or calls controller.abort() with real fetch).
    const controller = new AbortController();
    let ignore = false;

    // 2. Debounce timer: waits until user stops typing for 400ms
    const debounceId = setTimeout(async () => {
      try {
        setLoading(true);
        setStatusLog(`Fetching "/students?q=${query}"...`);

        // Simulating a real `fetch(url, { signal: controller.signal })` delay
        await new Promise((resolve, reject) => {
          const networkDelay = setTimeout(resolve, 500);
          controller.signal.addEventListener("abort", () => {
            clearTimeout(networkDelay);
            reject(new DOMException("Aborted", "AbortError"));
          });
        });

        if (ignore) return;

        const q = query.trim().toLowerCase();
        const filtered = MOCK_FASTAPI_RECORDS.filter(
          (row) =>
            row.student.toLowerCase().includes(q) ||
            row.subject.toLowerCase().includes(q)
        );

        setResults(filtered);
        setLoading(false);
        setStatusLog(`Loaded ${filtered.length} record(s) for "${query || "all"}"`);
      } catch (err) {
        if (err.name === "AbortError") return; // Expected when cancelled!
        setLoading(false);
        setStatusLog("Request failed");
      }
    }, 400);

    // 3. Cleanup cancels BOTH the pending debounce AND any in-flight request
    return () => {
      ignore = true;
      clearTimeout(debounceId);
      controller.abort();
    };
  }, [query]);

  return (
    <section className="space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-crimson">
          Level 4 • Expert
        </span>
        <h2 className="text-2xl font-semibold">
          Debounced Async Fetching, Race Conditions &amp; When NOT to Use Effects
        </h2>
        <p className="text-sm text-gray-600">
          When fetching from FastAPI on every keystroke, older slow responses can arrive after newer ones. Using <span className="font-mono">AbortController</span> + debounce inside cleanup guarantees only the latest request updates state.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Debounced + Abortable Search */}
        <div className="p-4 bg-white/70 rounded-xl shadow space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">4A. FastAPI-Ready Search Pattern</h3>
            {loading && (
              <span className="text-xs font-mono text-crimson animate-pulse">
                Loading...
              </span>
            )}
          </div>

          <input
            type="text"
            value={query}
            onChange={handleQueryChange}
            placeholder="Search student or subject (BDA, DC, Arun)..."
            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
          />

          <p className="text-xs font-mono text-gray-500">{statusLog}</p>

          <ul className="divide-y divide-gray-200 text-sm">
            {results.map((item) => (
              <li key={item.id} className="py-1.5 flex justify-between">
                <span>
                  {item.student} <span className="text-gray-500">({item.subject})</span>
                </span>
                <span className="font-mono font-semibold">{item.attendance}</span>
              </li>
            ))}
            {results.length === 0 && (
              <li className="py-2 text-xs text-gray-500">No matching records.</li>
            )}
          </ul>
        </div>

        {/* Expert Rules: When NOT to use useEffect */}
        <div className="p-4 bg-ink text-white rounded-xl shadow space-y-3">
          <h3 className="font-semibold text-cream">
            4B. Expert Rule: You Might NOT Need useEffect
          </h3>
          <ul className="space-y-2 text-sm text-gray-200 list-disc pl-5">
            <li>
              <strong className="text-white">Calculating values:</strong> Don&apos;t store <span className="font-mono">percentage</span> in state and sync it with <span className="font-mono">useEffect</span>. Compute it directly during render (see 2B).
            </li>
            <li>
              <strong className="text-white">User clicks/submits:</strong> Put API <span className="font-mono">POST</span> requests inside your <span className="font-mono">onClick</span> / <span className="font-mono">onSubmit</span> handler, not inside an effect.
            </li>
            <li>
              <strong className="text-white">Infinite loop trap:</strong> Reading and setting the same state inside an effect with no dependency array (or depending on an object recreated every render) triggers endless re-renders.
            </li>
            <li>
              <strong className="text-white">StrictMode double-run:</strong> In dev, React runs mount → cleanup → mount once to prove your cleanup actually undoes what your effect started.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   PART 2: EXISTING TAILWIND WIDTH PLAYGROUND (Preserved on second tab)
   ============================================================================ */
function WidthPlayground() {
  return (
    <div className="space-y-12">
      {/* 1. Fixed Scale & Arbitrary Widths */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">1. Fixed Scale Widths (w-*)</h2>
          <p className="text-sm text-gray-600">
            Locks the box to an exact size. Notice these do not shrink when the screen gets smaller (and can overflow on very narrow screens).
          </p>
        </div>

        <div className="p-4 border-2 border-dashed border-gray-400 rounded-xl space-y-3 overflow-x-auto">
          <div className="w-24 p-2 bg-crimson text-white rounded text-xs font-mono">
            w-24 (96px)
          </div>
          <div className="w-48 p-2 bg-crimson/80 text-white rounded text-xs font-mono">
            w-48 (192px)
          </div>
          <div className="w-80 p-2 bg-crimson/60 text-white rounded text-xs font-mono">
            w-80 (320px)
          </div>
          <div className="w-[420px] p-2 bg-ink text-white rounded text-xs font-mono">
            w-[420px] (custom exact px)
          </div>
        </div>
      </section>

      {/* 2. Fractional / Percentage Widths */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">2. Fractional / Percentage Widths (w-1/2, w-1/3, w-full)</h2>
          <p className="text-sm text-gray-600">
            Sizes each div as a percentage of its parent container (shown by the dashed border).
          </p>
        </div>

        <div className="p-4 border-2 border-dashed border-gray-400 rounded-xl space-y-3">
          <div className="w-full p-3 bg-white/70 rounded-lg shadow text-xs font-mono">
            w-full (100% of parent)
          </div>

          <div className="flex gap-3">
            <div className="w-1/2 p-3 bg-white/70 rounded-lg shadow text-xs font-mono">
              w-1/2 (50%)
            </div>
            <div className="w-1/2 p-3 bg-white/70 rounded-lg shadow text-xs font-mono">
              w-1/2 (50%)
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-1/3 p-3 bg-crimson/20 rounded-lg shadow text-xs font-mono">
              w-1/3 (33.3%)
            </div>
            <div className="w-2/3 p-3 bg-crimson/10 rounded-lg shadow text-xs font-mono">
              w-2/3 (66.6%)
            </div>
          </div>
        </div>
      </section>

      {/* 3. Min and Max Width Limits */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">3. Min &amp; Max Width Limits (w-full + max-w-*, min-w-*)</h2>
          <p className="text-sm text-gray-600">
            Best for cards and popups: grows up to a ceiling on big screens, but shrinks smoothly on mobile without overflowing.
          </p>
        </div>

        <div className="p-4 border-2 border-dashed border-gray-400 rounded-xl space-y-3">
          <div className="w-full max-w-xs p-3 bg-white/80 rounded-lg shadow text-xs font-mono">
            w-full max-w-xs (caps at 320px)
          </div>
          <div className="w-full max-w-md p-3 bg-white/80 rounded-lg shadow text-xs font-mono">
            w-full max-w-md (caps at 448px)
          </div>
          <div className="w-full max-w-xl p-3 bg-white/80 rounded-lg shadow text-xs font-mono">
            w-full max-w-xl (caps at 576px)
          </div>
          <div className="w-fit min-w-52 p-3 bg-amber-100 rounded-lg shadow text-xs font-mono">
            w-fit min-w-52 (at least 208px, grows if text is longer)
          </div>
        </div>
      </section>

      {/* 4. Flexbox Sizing (flex-1 & shrink-0) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">4. Flexbox Sizing (flex-1, shrink-0)</h2>
          <p className="text-sm text-gray-600">
            Compare how a sibling box behaves with and without <span className="font-mono">shrink-0</span> when another box sits next to it.
          </p>
        </div>

        <div className="p-4 border-2 border-dashed border-gray-400 rounded-xl space-y-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">
              Protected card width (w-64 + shrink-0) + auto-filling popup (flex-1):
            </p>
            <div className="flex gap-4 items-start">
              <div className="w-64 shrink-0 p-4 bg-white rounded-xl shadow">
                <h3 className="font-semibold">Feature Card</h3>
                <p className="text-xs text-gray-500 font-mono mt-1">w-64 shrink-0</p>
              </div>
              <div className="flex-1 p-4 bg-crimson/15 border border-crimson/30 rounded-xl">
                <h3 className="font-semibold text-crimson">Extra Info Panel (flex-1)</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Takes all leftover space in the row without squishing the feature card on the left.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">
              Without shrink-0 (resize narrower to see the w-64 card get squished):
            </p>
            <div className="flex gap-4 items-start">
              <div className="w-64 p-4 bg-white rounded-xl shadow">
                <h3 className="font-semibold">Feature Card</h3>
                <p className="text-xs text-gray-500 font-mono mt-1">w-64 (no shrink-0)</p>
              </div>
              <div className="w-full p-4 bg-gray-200 rounded-xl">
                <h3 className="font-semibold">Greedy Sibling (w-full)</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Because this asks for w-full, flex shrinks the left box below 256px to make room.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Responsive Breakpoint Widths */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">5. Responsive Prefixes (sm:, md:, lg:)</h2>
          <p className="text-sm text-gray-600">
            Changes width automatically at different screen breakpoints as you resize the browser.
          </p>
        </div>

        <div className="p-4 border-2 border-dashed border-gray-400 rounded-xl">
          <div className="w-full sm:w-3/4 md:w-1/2 lg:w-1/3 p-4 bg-ink text-white rounded-xl shadow transition-all duration-300">
            <p className="font-mono text-xs">w-full sm:w-3/4 md:w-1/2 lg:w-1/3</p>
            <p className="text-sm text-gray-300 mt-1">
              Mobile: 100% | sm (640px+): 75% | md (768px+): 50% | lg (1024px+): 33%
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PART 3: NAVBAR TAILWIND UTILITIES & REACT `actions` PROP PLAYGROUND
   ============================================================================ */
function DemoNavbar({
  brand,
  links,
  actions,
  isSticky = true,
  useShrinkZero = true,
  useMxAuto = true,
  useTrackingTight = true,
  forceMobile = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`${isSticky ? "sticky top-0 z-50" : "relative"
        } bg-white/95 backdrop-blur border-b border-slate-200`}
    >
      <div
        className={`${useMxAuto ? "max-w-7xl mx-auto" : "w-full"
          } px-4 sm:px-6 h-14 flex items-center justify-between gap-4`}
      >
        {/* shrink-0 prevents the brand title from wrapping/squishing in narrow flex rows */}
        <div
          className={`${useShrinkZero ? "shrink-0" : ""
            } flex items-center gap-2`}
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-crimson" />
          <span
            className={`text-xl font-bold text-slate-800 ${useTrackingTight ? "tracking-tight" : "tracking-normal"
              }`}
          >
            {brand}
          </span>
        </div>

        {/* Desktop Links */}
        <nav
          className={`${forceMobile ? "hidden" : "hidden md:flex"
            } items-center gap-1`}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => e.preventDefault()}
              className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop `actions` prop slot (rendered once here for desktop) */}
        <div
          className={`${forceMobile ? "hidden" : "hidden md:flex"
            } items-center gap-2 shrink-0`}
        >
          {actions}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`${forceMobile ? "inline-flex" : "inline-flex md:hidden"
            } items-center justify-center px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm`}
          aria-label="Toggle demo navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Drawer: renders `actions` a SECOND time stacked vertically */}
      {menuOpen && (
        <div
          className={`${forceMobile ? "block" : "md:hidden"
            } border-t border-slate-200 bg-white px-4 py-3 space-y-3`}
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => e.preventDefault()}
                className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            {actions}
          </div>
        </div>
      )}
    </header>
  );
}

function NavbarPlayground() {
  const [actionPreset, setActionPreset] = useState("loggedOut");
  const [isSticky, setIsSticky] = useState(true);
  const [useShrinkZero, setUseShrinkZero] = useState(true);
  const [useMxAuto, setUseMxAuto] = useState(true);
  const [useTrackingTight, setUseTrackingTight] = useState(true);
  const [forceMobile, setForceMobile] = useState(false);

  const demoLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Docs", href: "#docs" },
  ];

  // Different JSX values passed into the `actions` prop
  const actionsByPreset = {
    loggedOut: (
      <>
        <button className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50">
          Log in
        </button>
        <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-slate-900 text-white hover:bg-slate-800">
          Sign up
        </button>
      </>
    ),
    loggedIn: (
      <>
        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
          Student: Arun (84%)
        </span>
        <button className="px-3 py-1.5 rounded-md text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50">
          Logout
        </button>
      </>
    ),
    searchAndAvatar: (
      <>
        <input
          type="text"
          placeholder="Search..."
          className="px-2.5 py-1 text-xs border border-slate-200 rounded-md bg-slate-50 text-slate-800"
        />
        <div className="w-7 h-7 rounded-full bg-crimson text-white text-xs font-bold flex items-center justify-center">
          AA
        </div>
      </>
    ),
  };

  return (
    <div className="space-y-10">
      {/* Intro + Live Interactive Controls */}
      <section className="space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-crimson">
            Tailwind Utilities + React Props
          </span>
          <h2 className="text-2xl font-semibold">
            1. Interactive Navbar Sandbox (Scroll inside the box!)
          </h2>
          <p className="text-sm text-gray-600">
            Toggle each utility or swap the <span className="font-mono">actions</span> prop below, then scroll inside the preview window to see how <span className="font-mono">sticky top-0 z-50</span> and the responsive drawer behave.
          </p>
        </div>

        {/* Control Toolbar */}
        <div className="p-4 bg-white/80 rounded-xl border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 mr-1">
              `actions` prop:
            </span>
            {[
              { id: "loggedOut", label: "Logged Out (Login + Sign up)" },
              { id: "loggedIn", label: "Logged In (Badge + Logout)" },
              { id: "searchAndAvatar", label: "Search + Avatar" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setActionPreset(opt.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition ${actionPreset === opt.id
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setIsSticky((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${isSticky
                ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                : "bg-slate-100 border-slate-300 text-slate-600"
                }`}
            >
              sticky top-0 z-50: {isSticky ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => setUseShrinkZero((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${useShrinkZero
                ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                : "bg-slate-100 border-slate-300 text-slate-600"
                }`}
            >
              shrink-0: {useShrinkZero ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => setUseMxAuto((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${useMxAuto
                ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                : "bg-slate-100 border-slate-300 text-slate-600"
                }`}
            >
              max-w-7xl mx-auto: {useMxAuto ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => setUseTrackingTight((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${useTrackingTight
                ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                : "bg-slate-100 border-slate-300 text-slate-600"
                }`}
            >
              tracking-tight: {useTrackingTight ? "ON" : "OFF"}
            </button>
            <button
              onClick={() => setForceMobile((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-mono border transition ${forceMobile
                ? "bg-crimson text-white border-crimson"
                : "bg-white border-slate-300 text-slate-700"
                }`}
            >
              Preview Width: {forceMobile ? "Mobile (360px)" : "Responsive"}
            </button>
          </div>
        </div>

        {/* Scrollable Mini-Viewport */}
        <div
          className={`${forceMobile ? "max-w-[360px]" : "w-full"
            } mx-auto h-72 overflow-y-auto rounded-xl border-2 border-slate-300 bg-slate-50 shadow-inner transition-all duration-300`}
        >
          <DemoNavbar
            brand="Ather Attendance"
            links={demoLinks}
            actions={actionsByPreset[actionPreset]}
            isSticky={isSticky}
            useShrinkZero={useShrinkZero}
            useMxAuto={useMxAuto}
            useTrackingTight={useTrackingTight}
            forceMobile={forceMobile}
          />

          <div className="p-5 space-y-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-800">
              Scroll down inside this box ↓
            </p>
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              When <span className="font-mono">sticky top-0 z-50</span> is ON, the navbar stays locked at the top of this scroll container while cards pass behind it.
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              Switch to <strong>Mobile (360px)</strong> and click <strong>☰</strong> to see the <span className="font-mono">actions</span> prop rendered a second time at the bottom of the mobile drawer!
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              Extra content block 1 — keep scrolling to test <span className="font-mono">z-50</span> layering.
            </div>
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              Extra content block 2 — end of scrollable preview.
            </div>
          </div>
        </div>
      </section>

      {/* 2. Utility-by-Utility Visual Breakdown */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          2. Tailwind CSS Utility Breakdown
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {/* sticky + top-0 + z-50 */}
          <div className="p-4 bg-white/80 rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-semibold text-slate-800">
              <span className="font-mono text-crimson">sticky top-0 z-50</span>
            </h3>
            <p className="text-sm text-slate-600">
              Sets <span className="font-mono">position: sticky</span>. Scrolls normally until hitting <span className="font-mono">top-0</span>, then locks in place while <span className="font-mono">z-50</span> keeps it layered above page content.
            </p>
          </div>

          {/* slate palette */}
          <div className="p-4 bg-white/80 rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-semibold text-slate-800">
              <span className="font-mono text-crimson">slate</span> (50 → 950)
            </h3>
            <p className="text-sm text-slate-600">
              Cool-toned gray palette with subtle blue undertones: <span className="font-mono">slate-50</span> for hover backgrounds, <span className="font-mono">slate-200</span> for borders, <span className="font-mono">slate-800</span> for crisp text.
            </p>
            <div className="flex gap-1.5 pt-1">
              {[
                { shade: "50", cls: "bg-slate-50 text-slate-800 border border-slate-200" },
                { shade: "200", cls: "bg-slate-200 text-slate-800" },
                { shade: "500", cls: "bg-slate-500 text-white" },
                { shade: "800", cls: "bg-slate-800 text-white" },
                { shade: "950", cls: "bg-slate-950 text-white" },
              ].map((item) => (
                <span
                  key={item.shade}
                  className={`px-2 py-1 rounded text-[11px] font-mono ${item.cls}`}
                >
                  {item.shade}
                </span>
              ))}
            </div>
          </div>

          {/* shrink-0 demo */}
          <div className="p-4 bg-white/80 rounded-xl border border-slate-200 space-y-2">
            <h3 className="font-semibold text-slate-800">
              <span className="font-mono text-crimson">shrink-0</span> (flex-shrink: 0)
            </h3>
            <p className="text-sm text-slate-600">
              Prevents the brand container from squishing or wrapping onto two lines inside a tight <span className="font-mono">flex</span> row.
            </p>
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 w-60 p-2 bg-slate-100 rounded border border-slate-200 overflow-hidden">
                <div className="shrink-0 font-bold text-xs text-slate-800 bg-white px-2 py-1 rounded border border-slate-200">
                  Ather Brand (shrink-0)
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Very long sibling content gets truncated instead
                </div>
              </div>
              <div className="flex items-center gap-2 w-60 p-2 bg-slate-100 rounded border border-slate-200 overflow-hidden">
                <div className="font-bold text-xs text-crimson bg-white px-2 py-1 rounded border border-slate-200">
                  Ather Brand (no shrink-0)
                </div>
                <div className="text-[11px] text-slate-500 whitespace-nowrap">
                  Squeezes brand!
                </div>
              </div>
            </div>
          </div>

          {/* tracking-tight + mx-auto */}
          <div className="p-4 bg-white/80 rounded-xl border border-slate-200 space-y-3">
            <div>
              <h3 className="font-semibold text-slate-800">
                <span className="font-mono text-crimson">tracking-tight</span> &amp; <span className="font-mono text-crimson">max-w-7xl mx-auto</span>
              </h3>
              <p className="text-sm text-slate-600">
                <span className="font-mono">tracking-tight</span> pulls bold heading letters closer (<span className="font-mono">-0.025em</span>), while <span className="font-mono">mx-auto</span> centers the <span className="font-mono">max-w-7xl</span> bar on wide monitors.
              </p>
            </div>
            <div className="p-2.5 bg-slate-50 rounded border border-slate-200 space-y-1">
              <p className="text-xl font-bold tracking-tight text-slate-800">
                Ather Attendance <span className="text-xs font-mono font-normal text-slate-500">(tracking-tight)</span>
              </p>
              <p className="text-xl font-bold tracking-widest text-slate-500">
                Ather Attendance <span className="text-xs font-mono font-normal">(tracking-widest)</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. React Prop: `actions` */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-semibold">
            3. React Prop: <span className="font-mono text-crimson">actions</span>
          </h2>
          <p className="text-sm text-gray-600">
            Unlike <span className="font-mono">links</span> (uniform <span className="font-mono">&lt;a&gt;</span> tags), right-side navbar UI changes depending on auth state. Passing JSX via <span className="font-mono">actions</span> keeps <span className="font-mono">Navbar</span> reusable, and <span className="font-mono">{"{actions}"}</span> is rendered twice: once for desktop (<span className="font-mono">hidden md:flex</span>) and once stacked inside the mobile drawer (<span className="font-mono">flex flex-col</span>).
          </p>
        </div>

        <pre className="p-4 rounded-xl bg-ink text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
{`<Navbar
  brand="Acme Corp"
  links={[
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
  ]}
  actions={
    <>
      <button className="text-sm font-medium text-slate-600">Log in</button>
      <button className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm">
        Sign up
      </button>
    </>
  }
/>`}
        </pre>
      </section>
    </div>
  );
}
