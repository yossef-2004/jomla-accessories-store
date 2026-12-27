import Image from "next/image";
import { imgDims, imgSrc } from "@/data/catalog";

/** يجب أن يكون الأب position:relative وله ارتفاع/نسبة أبعاد */
export function ProductImage({
  id,
  alt,
  size = "sm",
  fit = "cover",
  priority = false,
  sizes = "(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw",
  className = "",
}: {
  id: string;
  alt: string;
  size?: "sm" | "full";
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={imgSrc(id, size)}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes}
      className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
    />
  );
}

export function imageRatio(id: string) {
  const [w, h] = imgDims(id);
  return w / h;
}
