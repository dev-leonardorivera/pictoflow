const variants = {
  primary:
    "bg-accent text-[#0B0D10] hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45",
  dark:
    "border border-line bg-raised text-foreground hover:border-accent/50 hover:bg-panel disabled:cursor-not-allowed disabled:opacity-40",
  outline:
    "border border-line bg-panel text-foreground hover:border-accent/60 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-50",
  subtle: "text-muted hover:bg-raised hover:text-foreground disabled:opacity-40",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
