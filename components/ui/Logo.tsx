export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" />
        <path
          d="M12 2 L12 22 M2 12 L22 12 M4.93 4.93 L19.07 19.07 M19.07 4.93 L4.93 19.07"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2" fill="white" />
      </svg>
      <span className="text-white text-[15px] font-semibold tracking-tight">
        PlayScout
      </span>
    </div>
  );
}
