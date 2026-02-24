import GameCanvas from '../components/game/GameCanvas';

export default function GamePage() {
  return (
    <div className="w-full h-[calc(100vh-4rem)]">
      <GameCanvas />
    </div>
  );
}
