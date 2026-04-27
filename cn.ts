import { useEffect, useRef, useState } from "react";

const DIRECT_LINK = "https://omg10.com/4/9531366";
const DURATION_MS = 5000;

const FEATURED_SHOWS = [
  { title: "Dark Matter", genre: "Sci-Fi · Thriller", rating: "8.7" },
  { title: "The Bear", genre: "Drama · Comedy", rating: "9.0" },
  { title: "Shogun", genre: "Historical · Drama", rating: "9.2" },
  { title: "House of the Dragon", genre: "Fantasy · Action", rating: "8.5" },
  { title: "Fallout", genre: "Sci-Fi · Adventure", rating: "8.9" },
  { title: "True Detective", genre: "Crime · Mystery", rating: "8.8" },
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [autoOpened, setAutoOpened] = useState(false);
  const [bufferingDots, setBufferingDots] = useState(1);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  // Animated buffering dots
  useEffect(() => {
    const id = setInterval(() => {
      setBufferingDots((d) => (d % 3) + 1);
    }, 500);
    return () => clearInterval(id);
  }, []);

  // Progress bar animation
  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const pct = Math.min((elapsed / DURATION_MS) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setDone(true);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Auto-open link when done
  useEffect(() => {
    if (done && !autoOpened) {
      window.open(DIRECT_LINK, "_blank", "noopener,noreferrer");
      setAutoOpened(true);
    }
  }, [done, autoOpened]);

  const handlePlay = () => {
    window.open(DIRECT_LINK, "_blank", "noopener,noreferrer");
  };

  const dots = ".".repeat(bufferingDots);
  const secondsLeft = Math.ceil(((100 - progress) / 100) * (DURATION_MS / 1000));

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
      style={{ fontFamily: "'Inter', sans-serif", background: "#0a0a0f" }}
    >
      {/* ── Background Layer ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/movie-bg.jpg"
          alt="cinematic background"
          className="w-full h-full object-cover object-center"
          style={{ filter: "blur(6px) brightness(0.35) saturate(1.2)" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </div>

      {/* ── Navbar ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-14 py-5">
        {/* Logo */}
        <div className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center shadow-lg shadow-red-600/40">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">
            Stream<span className="text-red-500">Vault</span>
          </span>
        </div>
        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-7 text-sm text-gray-300 font-medium">
          {["Home", "Movies", "TV Shows", "New & Hot", "My List"].map((item) => (
            <button key={item} className="hover:text-white transition-colors duration-200">
              {item}
            </button>
          ))}
        </div>
        {/* Sign In */}
        <button className="hidden md:block text-sm font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors duration-200 px-5 py-2 rounded-lg">
          Sign In
        </button>
        {/* Mobile menu icon */}
        <div className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10">

        {/* Glow orb behind player */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Player Card */}
        <div
          className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          style={{
            background: "rgba(12,12,20,0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 0 60px rgba(220,38,38,0.12), 0 30px 80px rgba(0,0,0,0.8)",
          }}
        >
          {/* Video Preview Area */}
          <div className="relative w-full bg-black" style={{ aspectRatio: "16/9" }}>
            {/* Fake video frame */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated scan lines */}
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)",
                  backgroundSize: "100% 3px",
                }}
              />
              {/* Centered play icon / spinner */}
              {!done ? (
                <div className="flex flex-col items-center gap-4">
                  {/* Spinner ring */}
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 animate-spin" viewBox="0 0 80 80">
                      <circle
                        cx="40" cy="40" r="34"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="40" cy="40" r="34"
                        fill="none"
                        stroke="url(#spinGrad)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray="80 140"
                      />
                      <defs>
                        <linearGradient id="spinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ef4444" />
                          <stop offset="100%" stopColor="#f97316" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Film icon in center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm font-medium tracking-widest uppercase animate-pulse">
                    Buffering{dots}
                  </p>
                </div>
              ) : (
                /* Done state — big play button */
                <button
                  onClick={handlePlay}
                  className="group flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-500 transition-all duration-300 shadow-lg shadow-red-600/50 hover:scale-110 hover:shadow-red-500/60"
                >
                  <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 ml-1 drop-shadow-xl">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              )}
            </div>

            {/* Corner decorations */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded tracking-wide">
                HD
              </span>
              <span className="bg-white/10 text-white/70 text-xs font-medium px-2 py-0.5 rounded tracking-wide border border-white/10">
                4K
              </span>
            </div>

            {/* Top-right LIVE-style badge */}
            {!done && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/50 border border-white/10 rounded-full px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">
                  Loading
                </span>
              </div>
            )}
          </div>

          {/* ── Bottom Panel ── */}
          <div className="px-6 py-6 space-y-5">
            {/* Title row */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-white text-xl md:text-2xl font-bold leading-tight tracking-tight">
                  {done ? "✅ Video Ready to Play" : "⏳ Loading Video" + dots}
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  {done
                    ? "Your video has been loaded. Click the button below to watch."
                    : `Preparing your stream — ${secondsLeft}s remaining`}
                </p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                <div className="flex items-center gap-1 text-yellow-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-white font-semibold text-sm">9.1</span>
                </div>
                <span className="text-gray-500 text-xs">2024 · HD</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                <span>{done ? "Stream Ready" : "Buffering stream"}</span>
                <span className="text-red-400 font-semibold">
                  {Math.round(progress)}%
                </span>
              </div>
              {/* Track */}
              <div className="relative h-2 w-full rounded-full bg-white/10 overflow-hidden">
                {/* Shimmer */}
                {!done && (
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 50%, transparent 100%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 1.5s infinite",
                    }}
                  />
                )}
                {/* Fill */}
                <div
                  className="h-full rounded-full transition-none relative overflow-hidden"
                  style={{
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, #dc2626 0%, #ef4444 60%, #f97316 100%)",
                    boxShadow: done ? "none" : "0 0 12px rgba(239,68,68,0.7)",
                  }}
                >
                  {/* Moving highlight */}
                  {!done && (
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 1.2s infinite",
                      }}
                    />
                  )}
                </div>
                {/* Thumb dot */}
                {!done && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md shadow-red-500/40 border-2 border-red-500 transition-none"
                    style={{ left: `calc(${progress}% - 7px)` }}
                  />
                )}
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handlePlay}
              className={`group w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-base tracking-wide transition-all duration-300 ${
                done
                  ? "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/40 hover:shadow-red-500/50 hover:scale-[1.01]"
                  : "bg-white/5 text-white/40 border border-white/10 cursor-not-allowed"
              }`}
              disabled={!done}
            >
              {done ? (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:scale-110 transition-transform duration-200">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Click to Play
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Loading — Please Wait
                </>
              )}
            </button>

            {/* Footer note */}
            <p className="text-center text-xs text-gray-600 pt-1">
              🔒 Secure stream · No registration required · Available in 4K HDR
            </p>
          </div>
        </div>

        {/* ── Feature Badges ── */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { icon: "⚡", label: "Instant Streaming" },
            { icon: "🎬", label: "4K HDR Quality" },
            { icon: "🔒", label: "100% Secure" },
            { icon: "📱", label: "All Devices" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300 text-sm font-medium"
              style={{ backdropFilter: "blur(8px)" }}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </main>

      {/* ── Featured Shows Strip ── */}
      <section className="relative z-10 px-6 md:px-14 pb-12">
        <h2 className="text-white/70 text-xs font-semibold tracking-widest uppercase mb-4">
          Also Trending
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {FEATURED_SHOWS.map((show, i) => (
            <button
              key={show.title}
              onClick={handlePlay}
              className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-red-500/40 hover:bg-white/10 transition-all duration-300 text-left p-3 cursor-pointer"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Mini colored swatch */}
              <div
                className="w-full h-1 rounded-full mb-2 opacity-70 group-hover:opacity-100 transition-opacity"
                style={{
                  background: [
                    "linear-gradient(90deg,#7c3aed,#ec4899)",
                    "linear-gradient(90deg,#ea580c,#ef4444)",
                    "linear-gradient(90deg,#0ea5e9,#6366f1)",
                    "linear-gradient(90deg,#10b981,#0ea5e9)",
                    "linear-gradient(90deg,#f59e0b,#ef4444)",
                    "linear-gradient(90deg,#8b5cf6,#3b82f6)",
                  ][i % 6],
                }}
              />
              <p className="text-white font-semibold text-sm truncate group-hover:text-red-400 transition-colors">
                {show.title}
              </p>
              <p className="text-gray-500 text-xs mt-0.5 truncate">{show.genre}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="text-yellow-400 text-xs font-bold">{show.rating}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/5 px-6 md:px-14 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 select-none">
          <div className="w-5 h-5 rounded bg-red-600 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="text-white/50 text-xs font-semibold">
            StreamVault © {new Date().getFullYear()}
          </span>
        </div>
        <div className="flex items-center gap-5 text-xs text-gray-600">
          {["Privacy Policy", "Terms of Use", "Contact", "DMCA"].map((l) => (
            <button key={l} className="hover:text-gray-400 transition-colors">
              {l}
            </button>
          ))}
        </div>
      </footer>

      {/* ── Shimmer keyframe ── */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
