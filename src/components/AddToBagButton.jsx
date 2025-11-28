import { Button } from "./Button.jsx";

export function AddToBagButton({ disabled = false, className = "" }) {
  return (
    <Button
      disabled={disabled}
      className={`justify-center h-10 px-4 ${className}`}
      variant="primary"
    >
      Ajouter au panier
    </Button>
  );
}
