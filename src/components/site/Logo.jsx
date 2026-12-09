
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import LOGO_FULL from "@/assets/products/45A13FCD-CD3E-4CFC-9D68-7388557CABF5.PNG";

export default function Logo({ className = "" }) {
  return (
    <span translate="no" className={cn("notranslate inline-flex items-center", className)}>
      <Image
        src={LOGO_FULL}
        alt="ALLEVANDO — Il gestionale degli allevatori, per gli allevatori"
        fittingType="fit"
        className="h-12 w-auto sm:h-14"
      />
    </span>
  );
}
