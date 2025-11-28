import clsx from "clsx";

export function Card({ children, className }) {
  return <div className={clsx("ds-card shadow-sm", className)}>{children}</div>;
}

export function CardHeader({ children, className }) {
  return <div className={clsx("ds-card-header", className)}>{children}</div>;
}

export function CardBody({ children, className }) {
  return <div className={clsx("ds-card-body", className)}>{children}</div>;
}
