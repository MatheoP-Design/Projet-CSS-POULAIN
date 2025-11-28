import clsx from "clsx";

export function Input({ label, helper, className, ...props }) {
  return (
    <label className={clsx("flex flex-col gap-1 text-sm", className)}>
      {label && <span className="ds-label">{label}</span>}
      <input className="ds-input" {...props} />
      {helper && <span className="text-xs text-slate-500">{helper}</span>}
    </label>
  );
}
