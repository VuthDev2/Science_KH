import { ScienceLogo } from "@/components/brand/science-logo";

interface MobileBrandHeaderProps {
  subtitle?: string;
}

export function MobileBrandHeader({ subtitle = "Cambodian STEM Platform" }: MobileBrandHeaderProps) {
  return (
    <div className="flex lg:hidden items-center justify-start gap-3 mb-6 select-none animate-in fade-in slide-in-from-top-1 duration-300">
      <ScienceLogo className="h-10 w-10" />
      <div className="flex flex-col text-left">
        <span className="font-extrabold text-xl tracking-tight text-[#111827] leading-tight">
          Science<span className="text-[#059669]">KH</span>
        </span>
        <span className="text-[11px] font-medium text-[#64748B] leading-none mt-0.5">
          {subtitle}
        </span>
      </div>
    </div>
  );
}

