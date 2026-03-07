import { Physics } from "@react-three/cannon";
import { PointerLockControls, Sky } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Loader2 } from "lucide-react";
import { Suspense, useRef, useState } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import AuthPrompt from "./AuthPrompt";
import CourseCompleteModal from "./CourseCompleteModal";
import HUD from "./HUD";
import ParkourCourse from "./ParkourCourse";
import Player from "./Player";

export default function GameCanvas() {
  const [checkpointPosition, setCheckpointPosition] = useState<
    [number, number, number]
  >([0, 1, 0]);
  const [timerRunning, setTimerRunning] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [courseComplete, setCourseComplete] = useState(false);
  const [showAuthPrompt, setShowAuthPrompt] = useState(true);
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();
  const controlsRef = useRef<any>(null);

  const handleCheckpointReached = (position: [number, number, number]) => {
    setCheckpointPosition(position);
  };

  const handleCourseStart = () => {
    if (!timerRunning) {
      setTimerRunning(true);
      setStartTime(Date.now());
    }
  };

  const handleCourseComplete = (finalTime: number) => {
    setTimerRunning(false);
    setElapsedTime(finalTime);
    setCourseComplete(true);
  };

  const handleRetry = () => {
    setCourseComplete(false);
    setTimerRunning(false);
    setElapsedTime(0);
    setCheckpointPosition([0, 1, 0]);
  };

  return (
    <div className="relative w-full h-full">
      <Canvas
        shadows
        camera={{ fov: 75, near: 0.1, far: 1000 }}
        className="bg-gradient-to-b from-sky-400 to-sky-200"
      >
        <Suspense fallback={null}>
          <Sky sunPosition={[100, 20, 100]} />
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[50, 50, 25]}
            intensity={0.8}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={200}
            shadow-camera-left={-50}
            shadow-camera-right={50}
            shadow-camera-top={50}
            shadow-camera-bottom={-50}
          />
          <Physics gravity={[0, -30, 0]}>
            <Player
              checkpointPosition={checkpointPosition}
              onCourseStart={handleCourseStart}
              onCourseComplete={handleCourseComplete}
              isAuthenticated={isAuthenticated}
            />
            <ParkourCourse
              onCheckpointReached={handleCheckpointReached}
              isAuthenticated={isAuthenticated}
            />
          </Physics>
          <PointerLockControls ref={controlsRef} />
        </Suspense>
      </Canvas>

      <HUD
        timerRunning={timerRunning}
        startTime={startTime}
        checkpointPosition={checkpointPosition}
      />

      {!isAuthenticated && showAuthPrompt && (
        <AuthPrompt onDismiss={() => setShowAuthPrompt(false)} />
      )}

      {courseComplete && (
        <CourseCompleteModal
          finalTime={elapsedTime}
          courseId={BigInt(1)}
          onRetry={handleRetry}
          isAuthenticated={isAuthenticated}
        />
      )}

      <div className="absolute bottom-4 left-4 bg-black/60 text-white px-4 py-2 rounded-lg text-sm backdrop-blur">
        <p className="font-semibold mb-1">Controls:</p>
        <p>WASD - Move | Space - Jump | Mouse - Look</p>
        <p className="text-xs text-gray-300 mt-1">Click to start</p>
      </div>
    </div>
  );
}
