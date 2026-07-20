import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

export default function CartDrawer({ isOpen, onClose }) {
const {
cartItems,
updateQuantity,
removeFromCart,
clearCart,
subtotal,
} = useCart();

const { showToast } = useToast();

// Calculations
const vat = subtotal * 0.13;
const shipping = cartItems.length > 0 ? 250 : 0;
const total = subtotal + vat + shipping;

const handleRemove = (id, name) => {
removeFromCart(id);
showToast(`${name} removed from cart`, "success");
};

const handleClear = () => {
clearCart();
showToast("Cart cleared", "success");
};

return (
<>
{/* BACKDROP */}
<div
onClick={onClose}
className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
/>
  {/* DRAWER */}
  <aside
    className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col ${
      isOpen ? "translate-x-0" : "translate-x-full"
    }`}
  >

    {/* HEADER */}
    <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--brand-border)]">
      <div>
        <h2 className="text-2xl font-black text-slate-900">
          Vault Basket
        </h2>
        <p className="text-sm text-slate-500">
          {cartItems.length} item(s)
        </p>
      </div>

      <button
        onClick={onClose}
        className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 text-xl"
      >
        ×
      </button>
    </div>

    {/* CONTENT */}
    <div className="flex-1 overflow-y-auto">

      {/* EMPTY STATE */}
      {cartItems.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center px-6 text-center">
          <div className="text-7xl mb-4">🛒</div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            Your basket is empty
          </h3>
          <p className="text-slate-600">
            Add some premium cocktails to begin your order.
          </p>
        </div>
      )}

      {/* ITEM LIST */}
      {cartItems.length > 0 && (
        <div className="p-4 space-y-4">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl p-4 border border-[var(--brand-border)]"
            >
              <div className="flex gap-4">

                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                />

                {/* DETAILS */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-slate-900 truncate">
                      {item.name}
                    </h4>

                    <button
                      onClick={() => handleRemove(item.id, item.name)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="text-[var(--brand-gold)] font-bold mt-1">
                    Rs. {item.price.toLocaleString()}
                  </p>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-9 h-9 hover:bg-slate-100 font-bold"
                      >
                        −
                      </button>

                      <div className="w-10 h-9 flex items-center justify-center font-semibold">
                        {item.quantity}
                      </div>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-9 h-9 hover:bg-slate-100 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-500">Line Total</p>
                      <p className="font-bold text-slate-900">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

    {/* FOOTER / ORDER SUMMARY */}
    {cartItems.length > 0 && (
      <div className="border-t border-[var(--brand-border)] p-6 space-y-4 bg-white">

        {/* Summary rows */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-medium">
              Rs. {subtotal.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-600">VAT (13%)</span>
            <span className="font-medium">
              Rs. {Math.round(vat).toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-600">Shipping</span>
            <span className="font-medium">
              Rs. {shipping.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="border-t border-[var(--brand-border)] pt-4 flex justify-between items-center">
          <span className="text-lg font-bold text-slate-900">
            Grand Total
          </span>

          <span className="text-2xl font-black text-[var(--brand-gold)]">
            Rs. {Math.round(total).toLocaleString()}
          </span>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() =>
              showToast("Checkout flow will be added next sprint", "success")
            }
            className="w-full bg-[var(--brand-burgundy)] hover:bg-[#8F2445] text-white py-4 rounded-2xl font-bold transition-colors shadow-lg"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={handleClear}
            className="w-full border border-slate-300 hover:bg-slate-50 text-slate-700 py-3 rounded-2xl font-medium transition-colors"
          >
            Clear Basket
          </button>
        </div>
      </div>
    )}
  </aside>
</>

);
}
