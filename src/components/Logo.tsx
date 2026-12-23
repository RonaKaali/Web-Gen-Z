export default function Logo({ className = "", warna = "currentColor" }: { className?: string; warna?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-heading text-[27px] leading-none ${className}`}>
      <svg viewBox="110 120 880 720" className="h-7 w-auto" aria-hidden="true">
        <g fill="none" stroke={warna} strokeLinecap="round" strokeLinejoin="round" strokeWidth="118">
          <polyline points="196,352 352,742 512,430 672,742 840,300" />
          <polyline points="916,463 852,268 675,371" />
        </g>
      </svg>
      webgenz
    </span>
  );
}
