export function PressedBotanicalSprig({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Delicate stem */}
      <path
        d="M58 172C59 138 61 102 64 68C66 48 69 29 73 14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Left dried leaves */}
      <path
        d="M60 132C44 126 30 116 22 104C36 105 49 113 60 126"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M62 98C47 89 36 77 31 64C44 68 55 79 62 92"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M66 64C55 56 48 45 45 34C54 39 62 49 66 59"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Right dried leaves */}
      <path
        d="M61 118C77 110 92 99 101 86C87 88 73 97 61 111"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M64 82C78 73 90 61 96 48C83 52 72 62 64 76"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Small pressed rosebud crown */}
      <path
        d="M73 14C69 20 69 26 73 30C78 26 80 19 73 14Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <circle cx="45" cy="34" r="1.6" fill="currentColor" opacity="0.45" />
      <circle cx="96" cy="48" r="1.6" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

export function VintagePostmarkStamp({
  label,
  year = '2026',
  className = '',
}: {
  label: string;
  year?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex h-20 w-20 select-none flex-col items-center justify-center rounded-full border border-dashed border-[#8F6E38]/45 text-center text-[#6E1E2B]/65 ${className}`}
    >
      <div className="flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full border border-[#8F6E38]/30 px-1.5">
        <span className="font-display text-[8px] tracking-[0.18em] text-[#6E1E2B]/70 leading-tight">
          {label}
        </span>
        <span className="my-1 h-px w-8 bg-[#B89356]/45" />
        <span className="font-serif text-[9px] tracking-[0.16em] text-[#8F6E38]/85 tabular-nums">
          {year}
        </span>
      </div>
    </div>
  );
}

export function GoldFiligreeDivider({className = ''}: {className?: string}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B89356]/60 sm:w-20" />
      <svg
        viewBox="0 0 28 16"
        className="h-3.5 w-7 text-[#B89356]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 2L17.5 8L14 14L10.5 8L14 2Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path
          d="M2 8H9M19 8H26"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#B89356]/60 sm:w-20" />
    </div>
  );
}
