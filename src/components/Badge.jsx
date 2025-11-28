import clsx from "clsx";

export function Badge({ children, className }) {
  return (
    <span className={clsx("ds-badge bg-green-600 text-white", className)}>
      {children}
    </span>
  );
}
