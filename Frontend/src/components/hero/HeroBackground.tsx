/** Section-wide backdrop: grid, light beams, portrait, and soft colour orbs. */
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 cyber-grid opacity-30" />

      {/* Light beams coming from behind the portrait */}
      <div className="hero-beams">
        <span className="hero-beam hero-beam--1" />
        <span className="hero-beam hero-beam--2" />
        <span className="hero-beam hero-beam--3" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-bg-primary/25 to-cyber-bg-primary" />

      <div className="absolute left-[10%] top-[20%] h-[300px] w-[300px] rounded-full bg-cyber-cyan/15 blur-[120px] animate-pulse-slow" />
      <div
        className="absolute bottom-[20%] right-[10%] h-[350px] w-[350px] rounded-full bg-cyber-purple/15 blur-[130px] animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />
    </div>
  );
}
