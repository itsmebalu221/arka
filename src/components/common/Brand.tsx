import Image from "next/image";

export function Brand({ width = 106, priority = false }: { width?: number; priority?: boolean }) {
  return <Image className="brand-image" src="/logos/arka.webp" alt="ARKA Technospace" width={width} height={Math.round(width * 524 / 1475)} preload={priority} unoptimized />;
}
