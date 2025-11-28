export function ProductPrice({ price = 129, currency = "€", discount = 0, quantity = 1 }) {
  const hasDiscount = discount > 0;
  const finalPrice = hasDiscount ? price * (1 - discount) : price;
  const totalPrice = finalPrice * quantity;

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-2xl font-semibold text-slate-900">
        {Math.round(totalPrice)}{currency}
      </span>
      {hasDiscount && (
        <>
          <span className="text-sm line-through text-slate-400">
            {Math.round(price * quantity)}{currency}
          </span>
          <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
            -{Math.round(discount * 100)}%
          </span>
        </>
      )}
    </div>
  );
}
