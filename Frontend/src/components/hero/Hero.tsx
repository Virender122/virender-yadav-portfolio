import { portfolioData } from "../../data/portfolioData";
import GameBoard from "./GameBoard";
import GameSidebar from "./GameSidebar";
import HeroBackground from "./HeroBackground";
import ProfileCard from "./ProfileCard";
import { useSnakeLadderGame } from "./useSnakeLadderGame";

interface HeroProps {
  onNavClick: (section: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  const game = useSnakeLadderGame(portfolioData.name);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cyber-bg-primary pt-5"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          <GameSidebar game={game} />
          <GameBoard game={game} />
          <ProfileCard onNavClick={onNavClick} />
        </div>
      </div>
    </section>
  );
}
