import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  priority?: boolean;
}

export function Logo({ className, priority = false }: LogoProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src="/brand/chekkosmx-logo.png"
        alt="Chekkos México"
        width={216}
        height={30}
        priority={priority}
        className="h-[30px] w-[216px] object-contain object-left"
      />
    </div>
  );
}
