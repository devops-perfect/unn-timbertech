import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const OFFICIAL_LOGO_URL =
  "https://unntimbertechs.com/wp-content/uploads/2021/12/logo-ratina-1-e1648127409613.png";

const LOGO_INTRINSIC_WIDTH = 426;
const LOGO_INTRINSIC_HEIGHT = 60;

interface BrandLogoProps {
  variant?: "header" | "drawer" | "footer";
  priority?: boolean;
  onClick?: () => void;
  className?: string;
}

export function BrandLogo({
  variant = "header",
  priority = false,
  onClick,
  className,
}: BrandLogoProps) {
  const isFooter = variant === "footer";

  const imageClasses = cn(
    "block w-auto max-w-full object-contain",
    variant === "header" && "h-[28px] sm:h-[33px] lg:h-[32px]",
    variant === "drawer" && "h-[22px] sm:h-[24px]",
    variant === "footer" && "h-[26px] sm:h-[30px]"
  );

  const logoImage = (
    <Image
      src={OFFICIAL_LOGO_URL}
      alt="UNN Timbertechs Logo"
      width={LOGO_INTRINSIC_WIDTH}
      height={LOGO_INTRINSIC_HEIGHT}
      priority={priority}
      className={imageClasses}
    />
  );

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="UNN Timbertechs — Home"
      className={cn(
        "inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isFooter
          ? "rounded-[2px] bg-white px-4 py-3 focus-visible:ring-white/60 focus-visible:ring-offset-navy-dark"
          : "focus-visible:ring-navy/40 focus-visible:ring-offset-white",
        className
      )}
    >
      {logoImage}
    </Link>
  );
}
