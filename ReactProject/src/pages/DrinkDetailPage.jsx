import { useParams } from "react-router-dom";
import { useState } from "react";
import { useToast } from '../context/ToastContext'
import useDrinkDetails from "../hooks/useDrinkDetails";
import { normalizeIngredients } from "../utils/normalizeIngredients";
import { useCart } from "../context/CartContext";

export default function DrinkDetailPage() {
const { showToast } = useToast()

// 1. Get ID from URL
const { id } = useParams();

// 2. Fetch drink data
const { data: drink, isLoading, isError } = useDrinkDetails(id);

// 3. Cart context
const { addToCart } = useCart();

// 4. Local quantity state
const [quantity, setQuantity] = useState(1);

// Loading state
if (isLoading) {
return ( 
<div className="max-w-7xl mx-auto px-4 py-16"> 
<div className="grid lg:grid-cols-2 gap-10 animate-pulse"> 
    <div className="h-[500px] bg-slate-200 rounded-3xl" /> 
        <div className="space-y-4"> 
            <div className="h-8 bg-slate-200 rounded w-2/3" /> 
                <div className="h-4 bg-slate-200 rounded w-1/2" /> 
                     <div className="h-64 bg-slate-200 rounded-2xl" /> 
        </div> 
    </div> 
</div>
);
}

// Error state
if (isError || !drink) {
return ( 
<div className="max-w-3xl mx-auto px-4 py-20 text-center"> 
<div className="text-6xl mb-4">⚠️</div> 
<h2 className="text-3xl font-bold text-[var(--brand-navy)] mb-3">Drink not found </h2> 
<p className="text-slate-600">The requested cocktail could not be loaded. </p> 
</div>
);
}

const ingredients = normalizeIngredients(drink);

const hash =
drink.idDrink.charCodeAt(0) +
drink.idDrink.charCodeAt(1) +
drink.idDrink.charCodeAt(drink.idDrink.length - 1);

const priceNPR = (hash % 45 + 14) * 250;

// Add to cart handler
const handleAddToCart = () => {
  addToCart(
    {
      id: drink.idDrink,
      name: drink.strDrink,
      image: drink.strDrinkThumb,
      price: priceNPR,
    },
    quantity
  )

  showToast(
    `${quantity} × ${drink.strDrink} added to cart`,
    'success'
  )
}
return ( 
<div className="max-w-[1500px] mx-auto px-6 py-10">
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
    {/* LEFT: LARGE IMAGE */}
    <div className="sticky top-24">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <img
          src={drink.strDrinkThumb}
          alt={drink.strDrink}
          className="w-full h-[620px] object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
    </div>

    {/* RIGHT: DETAILS */}
    <div className="space-y-6">

      {/* Badge */}
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          drink.strAlcoholic === "Alcoholic"
            ? "bg-amber-100 text-amber-800"
            : "bg-green-100 text-green-800"
        }`}
      >
        {drink.strAlcoholic}
      </span>

      {/* Title */}
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
          {drink.strDrink}
        </h1>

        <p className="text-slate-500 mt-2 text-lg">
          Professional mixology specification
        </p>
      </div>

      {/* Price */}
      <div className="text-4xl font-black text-[var(--brand-gold)]">
        Rs. {priceNPR.toLocaleString()}
      </div>

      {/* INGREDIENT TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">
            Ingredient Formula
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {ingredients.map((item, index) => (
            <div
              key={index}
              className={`px-5 py-3 flex items-center justify-between ${
                index % 2 === 0 ? "bg-slate-50/50" : "bg-white"
              }`}
            >
              <span className="font-medium text-slate-900">
                {item.name}
              </span>

              <span className="text-slate-600 text-sm">
                {item.measure}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* INSTRUCTIONS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h2 className="text-xl font-bold text-slate-900 mb-3">
          Preparation Instructions
        </h2>

        <p className="text-slate-700 leading-relaxed">
          {drink.strInstructions}
        </p>
      </div>

      {/* QUANTITY + CART */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">

        {/* Quantity */}
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-900">
            Quantity
          </span>

          <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-12 h-12 flex items-center justify-center hover:bg-slate-100 text-xl font-bold"
            >
              −
            </button>

            <div className="w-16 h-12 flex items-center justify-center font-bold text-lg">
              {quantity}
            </div>

            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-12 h-12 flex items-center justify-center hover:bg-slate-100 text-xl font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-[var(--brand-burgundy)] hover:bg-[#8F2445] active:scale-[0.99] text-white py-4 rounded-2xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/25"
        >
          Commit to Vault Basket
        </button>
      </div>
    </div>
  </div>
</div>
)
}
