import { useBox } from "@react-three/cannon";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { getTextureForBlockType } from "../../utils/blockTextures";

interface BlockProps {
  position: [number, number, number];
  blockType: "grass" | "stone" | "wood";
  size?: [number, number, number];
}

export default function Block({
  position,
  blockType,
  size = [1, 1, 1],
}: BlockProps) {
  const [ref] = useBox(() => ({
    type: "Static",
    position,
    args: size,
  }));

  const texturePath = getTextureForBlockType(blockType);
  const texture = useTexture(texturePath);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;

  return (
    <mesh ref={ref as any} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}
