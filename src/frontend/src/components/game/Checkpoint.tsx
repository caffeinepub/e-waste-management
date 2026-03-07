import { useBox } from "@react-three/cannon";
import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type * as THREE from "three";
import { useReachCheckpointMutation } from "../../hooks/useQueries";
import { CHECKPOINT_TEXTURE } from "../../utils/blockTextures";

interface CheckpointProps {
  position: [number, number, number];
  courseId: bigint;
  onReached: (position: [number, number, number]) => void;
  isAuthenticated: boolean;
}

export default function Checkpoint({
  position,
  courseId,
  onReached,
  isAuthenticated,
}: CheckpointProps) {
  const [_ref] = useBox(() => ({
    type: "Static",
    position,
    args: [2, 3, 2],
    isTrigger: true,
  }));

  const meshRef = useRef<THREE.Mesh>(null);
  const [activated, setActivated] = useState(false);
  const reachCheckpointMutation = useReachCheckpointMutation();
  const texture = useTexture(CHECKPOINT_TEXTURE);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(1, scale, 1);
    }
  });

  const handleCollision = () => {
    if (!activated) {
      setActivated(true);
      onReached(position);
      if (isAuthenticated) {
        reachCheckpointMutation.mutate({ position, courseId });
      }
    }
  };

  return (
    <mesh ref={meshRef} position={position} onPointerEnter={handleCollision}>
      <boxGeometry args={[2, 3, 2]} />
      <meshStandardMaterial
        map={texture}
        emissive={activated ? "#00ff00" : "#ffff00"}
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}
