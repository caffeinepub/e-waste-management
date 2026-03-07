import { courseLayouts } from "../../data/courseLayouts";
import Block from "./Block";
import Checkpoint from "./Checkpoint";

interface ParkourCourseProps {
  onCheckpointReached: (position: [number, number, number]) => void;
  isAuthenticated: boolean;
}

export default function ParkourCourse({
  onCheckpointReached,
  isAuthenticated,
}: ParkourCourseProps) {
  const course = courseLayouts[0];

  return (
    <group>
      {course.blocks.map((block) => (
        <Block
          key={`block-${block.position.join(",")}`}
          position={block.position}
          blockType={block.type}
          size={block.size || [1, 1, 1]}
        />
      ))}
      {course.checkpoints.map((checkpoint) => (
        <Checkpoint
          key={`checkpoint-${checkpoint.position.join(",")}`}
          position={checkpoint.position}
          courseId={BigInt(1)}
          onReached={onCheckpointReached}
          isAuthenticated={isAuthenticated}
        />
      ))}
    </group>
  );
}
