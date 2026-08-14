import Image from "next/image";
import { getAsset } from "@/lib/assets";

export function CreditedImage({ assetPath, priority = false, className = "" }: { assetPath: string; priority?: boolean; className?: string }) {
  const asset = getAsset(assetPath);

  return (
    <figure className={`credited-image ${className}`.trim()}>
      <Image src={asset.path} width={asset.width} height={asset.height} alt={asset.alt} priority={priority} sizes="(max-width: 760px) 100vw, 1180px" />
      <figcaption>
        {asset.credit} · <a href={asset.sourceUrl} target="_blank" rel="noreferrer">Source</a>
      </figcaption>
    </figure>
  );
}
