export default function BrandMark() {
  return (
    <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent bg-accent text-[#0B0D10]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="9" cy="9" r="1.5" fill="currentColor" />
        <path
          d="m5 17 4.5-4 3 2.5 2.5-2 4 3.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
