import assetsData from "@/content/assets.json";

export type VisualAsset = {
  path: string;
  alt: string;
  width: number;
  height: number;
  sourceUrl: string;
  credit: string;
};

const assets = assetsData as VisualAsset[];
const assetByPath = new Map(assets.map((asset) => [asset.path, asset]));

export function getAsset(path: string) {
  const asset = assetByPath.get(path);
  if (!asset) throw new Error(`Configured asset does not exist: ${path}`);
  return asset;
}
