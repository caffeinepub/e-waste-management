import { useSphere } from "@react-three/cannon";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { Vector3 } from "three";
import * as THREE from "three";
import { useKeyboardControls } from "../../hooks/useKeyboardControls";
import { useCheckpointQuery } from "../../hooks/useQueries";

interface PlayerProps {
  checkpointPosition: [number, number, number];
  onCourseStart: () => void;
  onCourseComplete: (time: number) => void;
  isAuthenticated: boolean;
}

const MOVE_SPEED = 5;
const JUMP_VELOCITY = 10;
const PLAYER_HEIGHT = 1.8;

export default function Player({
  checkpointPosition,
  onCourseStart,
  onCourseComplete,
  isAuthenticated,
}: PlayerProps) {
  const { forward, backward, left, right, jump } = useKeyboardControls();
  const { camera } = useThree();
  const [hasStarted, setHasStarted] = useState(false);
  const startTimeRef = useRef<number>(0);
  const { data: savedCheckpoint } = useCheckpointQuery();

  const initialPosition: [number, number, number] =
    isAuthenticated && savedCheckpoint ? savedCheckpoint.position : [0, 2, 0];

  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: "Dynamic",
    position: initialPosition,
    args: [0.5],
    fixedRotation: true,
  }));

  const velocity = useRef([0, 0, 0]);
  const position = useRef(initialPosition);

  useEffect(() => {
    const unsubscribeVel = api.velocity.subscribe((v) => {
      velocity.current = v;
    });
    const unsubscribePos = api.position.subscribe((p) => {
      position.current = p as [number, number, number];
    });
    return () => {
      unsubscribeVel();
      unsubscribePos();
    };
  }, [api]);

  useFrame(() => {
    const [px, py, pz] = position.current;

    // Camera follows player
    camera.position.set(px, py + PLAYER_HEIGHT - 0.5, pz);

    // Movement
    const direction = new Vector3();
    const frontVector = new Vector3(
      0,
      0,
      (backward ? 1 : 0) - (forward ? 1 : 0),
    );
    const sideVector = new Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(MOVE_SPEED)
      .applyEuler(camera.rotation);

    api.velocity.set(direction.x, velocity.current[1], direction.z);

    // Jump
    if (jump && Math.abs(velocity.current[1]) < 0.1) {
      api.velocity.set(velocity.current[0], JUMP_VELOCITY, velocity.current[2]);
    }

    // Check if moved from start
    if (!hasStarted && (Math.abs(px) > 0.5 || Math.abs(pz) > 0.5)) {
      setHasStarted(true);
      startTimeRef.current = Date.now();
      onCourseStart();
    }

    // Respawn if fallen
    if (py < -10) {
      api.position.set(...checkpointPosition);
      api.velocity.set(0, 0, 0);
    }

    // Check finish area (example: x > 50)
    if (px > 50 && hasStarted) {
      const finalTime = Date.now() - startTimeRef.current;
      onCourseComplete(finalTime);
      setHasStarted(false);
    }
  });

  return <mesh ref={ref as any} />;
}
