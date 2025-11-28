import clsx from "clsx";

export function Button({ children, variant = "primary", disabled = false, className, ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.995] px-4 py-2";
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80",
    outline:
      "border border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent",
  };

  return (
    <button
      disabled={disabled}
      className={clsx(base, variants[variant], disabled && "opacity-50 cursor-not-allowed", className)}
      {...props}
    >
      {children}
    </button>
  );
}
