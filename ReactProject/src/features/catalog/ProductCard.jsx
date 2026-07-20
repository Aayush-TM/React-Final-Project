import { Link } from "react-router-dom";
import { useCart } from '../../context/CartContext'
export default function ProductCard({ drink }) {
const id = drink.idDrink;
const { addToCart } = useCart()
const handleAddToCart = () => {
  addToCart({
    id: drink.idDrink,
    name: drink.strDrink,
    image: drink.strDrinkThumb,
    price: priceNPR,
  })
}
const hash =
id.charCodeAt(0) +
id.charCodeAt(1) +
id.charCodeAt(id.length - 1);

const priceNPR = (hash % 45 + 14) * 250;

return ( 
<div className="bg-white rounded-2xl border border-[var(--brand-border)] overflow-hidden hover:shadow-2xl transition-all duration-300 group">
  {/* CLICKABLE IMAGE */}
<div className="relative h-64">

  {/* Main image - STILL CLICKABLE */}
  <Link
    to={`/drink/${drink.idDrink}`}
    className="block h-full"
  >
    <img
      src={drink.strDrinkThumb}
      alt={drink.strDrink}
      className="w-full h-full object-cover"
    />
  </Link>

  <div
    className="
      absolute inset-0
      bg-white/95 backdrop-blur-sm
      opacity-0 invisible
      group-hover:opacity-100
      group-hover:visible
      transition-all duration-300
      z-20
      flex items-center justify-center
      p-4
      rounded-t-2xl
      pointer-events-none
    "
  >
    <img
      src={drink.strDrinkThumb}
      alt={drink.strDrink}
      className="max-w-full max-h-full object-contain drop-shadow-2xl"
    />
  </div>

</div>

  {/* CONTENT */}
  <div className="p-5">
    <h3 className="font-bold text-[var(--brand-navy)] text-lg mb-2 line-clamp-1">
      {drink.strDrink}
    </h3>
    <div className="flex items-center justify-between mb-4">
      <span className="text-2xl font-bold text-[var(--brand-gold)]">
        Rs. {priceNPR.toLocaleString()}
      </span>

      <span className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-600">
        Premium
      </span>
    </div>
    {/* BUY BUTTON */}
    <button
  onClick={handleAddToCart}
  className="w-full bg-[var(--brand-burgundy)] hover:bg-[#8F2445] text-white py-3 rounded-xl font-semibold transition-colors">
  Add to Cart
    </button>
  </div>
</div>

)
}
