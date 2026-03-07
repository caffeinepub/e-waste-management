export const GRASS_BLOCK_TEXTURE =
  "/assets/generated/grass-block.dim_256x256.png";
export const STONE_BLOCK_TEXTURE =
  "/assets/generated/stone-block.dim_256x256.png";
export const WOOD_BLOCK_TEXTURE =
  "/assets/generated/wood-block.dim_256x256.png";
export const CHECKPOINT_TEXTURE =
  "/assets/generated/checkpoint-marker.dim_256x256.png";

export function getTextureForBlockType(
  blockType: "grass" | "stone" | "wood",
): string {
  switch (blockType) {
    case "grass":
      return GRASS_BLOCK_TEXTURE;
    case "stone":
      return STONE_BLOCK_TEXTURE;
    case "wood":
      return WOOD_BLOCK_TEXTURE;
    default:
      return GRASS_BLOCK_TEXTURE;
  }
}
