import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";

/** Logo dourado da Modini (o mesmo do site anterior), com link para o início. */
export function Logo({ className = "", width = 118 }: { className?: string; width?: number }) {
  const { name, logo } = siteConfig;
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center rounded-sm ${className}`} aria-label={`${name}, página inicial`}>
      <Image src={logo.src} alt="" width={width} height={Math.round((width * logo.height) / logo.width)} unoptimized loading="eager" />
    </Link>
  );
}
