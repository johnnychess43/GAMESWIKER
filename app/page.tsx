import { ArrowRight, Bell, Gamepad2, Headphones, Search, Users, Video, Zap } from "lucide-react";

const streams = [
  { game: "VALORANT", title: "Ranked grind — road to Radiant 🔥", creator: "NovaPlays", viewers: "2.4K", emoji: "🎯", style: "valorant", tags: ["FPS", "Competitive"] },
  { game: "FORTNITE", title: "Zero Build with the squad!", creator: "PixelQueen", viewers: "1.8K", emoji: "⚡", style: "fortnite", tags: ["Battle Royale", "Squad"] },
  { game: "MINECRAFT", title: "Building our dream survival world", creator: "CraftedKenya", viewers: "946", emoji: "🌲", style: "minecraft", tags: ["Sandbox", "Chill"] }
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Gamepad2 size={21} /></span> GAMESWIKER</a>
        <nav className="navlinks"><a href="#">Home</a><a href="#live">Discover</a><a href="#community">Communities</a><a href="#live">Live streams</a></nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search"><Search size={17}/></button>
          <button className="icon-btn" aria-label="Notifications"><Bell size={17}/></button>
          <a className="login" href="#join">Log in</a>
          <a className="signup" href="#join">Join free</a>
        </div>
      </header>

      <div className="content">
        <section className="hero">
          <div>
            <div className="eyebrow">🌍 The world is your lobby</div>
            <h1>Your games.<br/><span>Your people. Your world.</span></h1>
            <p>Meet gamers who get you. Share your best plays, catch live streams, build your squad and make every game count.</p>
            <div className="hero-buttons"><a className="primary" href="#join">Enter the community <ArrowRight size={15} style={{display:"inline",verticalAlign:"middle",marginLeft:6}}/></a><a className="secondary" href="#live">Explore streams</a></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit"><div className="orbit-core">🎮</div><div className="float-tag one">✦ PLAY TOGETHER</div><div className="float-tag two">●  LIVE WORLDWIDE</div></div></div>
        </section>

        <section id="live">
          <div className="section-head"><div><h2><span style={{color:"#fb587b"}}>●</span> Live right now</h2><p>Jump into the action with gamers around the world.</p></div><a className="view-all" href="#join">View all streams <ArrowRight size={13} style={{display:"inline",verticalAlign:"middle"}}/></a></div>
          <div className="live-grid">
            {streams.map((stream) => <article className="stream-card" key={stream.creator}>
              <div className={`stream-thumb ${stream.style}`}><span>{stream.emoji}</span><b className="live-pill">● LIVE</b><small className="viewers">◉ {stream.viewers}</small></div>
              <div className="stream-info"><strong>{stream.title}</strong><p>{stream.creator} · {stream.game}</p><div className="game-tags">{stream.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
        </section>

        <section className="community-strip" id="community">
          <div><div className="eyebrow">ONE COMMUNITY. EVERY PLATFORM.</div><h3>Find your next gaming crew.</h3><p>From mobile legends to PC esports, there's a place for every player.</p></div>
          <a className="primary" href="#join">Find your squad <Users size={15} style={{display:"inline",verticalAlign:"middle",marginLeft:5}}/></a>
        </section>

        <section className="section-head" id="join"><div><h2>Ready to level up your gaming life?</h2><p>Create your gamer identity and connect with the global community.</p></div><a className="view-all" href="https://github.com/johnnychess43/GAMESWIKER">Open source on GitHub ↗</a></section>
      </div>
      <footer className="footer"><span>© 2026 GAMESWIKER. Built for gamers, everywhere.</span><span>PLAY · STREAM · CONNECT · CONQUER</span></footer>
    </main>
  );
}