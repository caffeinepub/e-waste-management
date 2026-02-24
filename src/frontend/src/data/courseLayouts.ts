interface BlockDefinition {
  position: [number, number, number];
  type: 'grass' | 'stone' | 'wood';
  size?: [number, number, number];
}

interface CheckpointDefinition {
  position: [number, number, number];
}

interface CourseLayout {
  id: number;
  name: string;
  blocks: BlockDefinition[];
  checkpoints: CheckpointDefinition[];
}

export const courseLayouts: CourseLayout[] = [
  {
    id: 1,
    name: 'The Gauntlet',
    blocks: [
      // Starting platform
      { position: [0, 0, 0], type: 'grass', size: [5, 1, 5] },
      
      // First jump section
      { position: [8, 0, 0], type: 'stone', size: [3, 1, 3] },
      { position: [14, 1, 0], type: 'stone', size: [3, 1, 3] },
      { position: [20, 2, 0], type: 'grass', size: [4, 1, 4] },
      
      // Gap with pillars
      { position: [26, 3, 0], type: 'wood', size: [2, 1, 2] },
      { position: [30, 4, 0], type: 'wood', size: [2, 1, 2] },
      
      // Wide platform
      { position: [36, 5, 0], type: 'grass', size: [6, 1, 6] },
      
      // Zigzag section
      { position: [42, 5, -3], type: 'stone', size: [3, 1, 3] },
      { position: [46, 5, 3], type: 'stone', size: [3, 1, 3] },
      { position: [50, 6, 0], type: 'grass', size: [5, 1, 5] },
      
      // Finish platform
      { position: [58, 7, 0], type: 'grass', size: [8, 1, 8] },
      
      // Ground plane (for reference)
      { position: [30, -5, 0], type: 'stone', size: [100, 1, 100] },
    ],
    checkpoints: [
      { position: [20, 4, 0] },
      { position: [36, 7, 0] },
    ],
  },
];
