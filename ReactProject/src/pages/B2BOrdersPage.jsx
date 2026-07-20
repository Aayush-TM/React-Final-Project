import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

import { orderSchema } from "../features/b2b/orderSchema";
import { useToast } from "../context/ToastContext";

export default function B2BOrdersPage() {
const { showToast } = useToast();
const [isSubmitting, setIsSubmitting] = useState(false);

const {
register,
handleSubmit,
reset,
formState: { errors },
} = useForm({
resolver: zodResolver(orderSchema),
defaultValues: {
companyName: "",
contactPerson: "",
email: "",
phone: "",
category: undefined,
quantity: 100,
deliveryDate: "",
specialRequirements: "",
},
});

const onSubmit = async (data) => {
try {
setIsSubmitting(true);

  // Simulate API request
  await new Promise(resolve => setTimeout(resolve, 1500));

  console.log("B2B Order:", data);

  showToast(
    `Wholesale inquiry submitted for ${data.companyName}`,
    "success"
  );

  reset();
} catch (error) {
  showToast("Failed to submit inquiry", "error");
} finally {
  setIsSubmitting(false);
}

};

return ( <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
  {/* HERO */}
  <div className="bg-gradient-to-r from-[var(--brand-navy)] to-[var(--brand-burgundy)] rounded-3xl p-8 text-white">
    <h1 className="text-4xl font-black mb-3">
      B2B Wholesale Orders
    </h1>

    <p className="text-slate-200 text-lg max-w-2xl">
      Submit a professional wholesale inquiry for hotels, restaurants,
      bars, event venues, and retail distribution partners.
    </p>
  </div>

  {/* FORM CARD */}
  <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 md:p-8">

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {/* Company + Contact */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Company Name
          </label>

          <input
            {...register("companyName")}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            placeholder="Hotel Everest Pvt. Ltd."
          />

          {errors.companyName && (
            <p className="text-red-600 text-sm">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Contact Person
          </label>

          <input
            {...register("contactPerson")}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            placeholder="Aayush Thapa"
          />

          {errors.contactPerson && (
            <p className="text-red-600 text-sm">
              {errors.contactPerson.message}
            </p>
          )}
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Business Email
          </label>

          <input
            type="email"
            {...register("email")}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            placeholder="procurement@company.com"
          />

          {errors.email && (
            <p className="text-red-600 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Phone Number
          </label>

          <input
            {...register("phone")}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            placeholder="+977 98XXXXXXXX"
          />

          {errors.phone && (
            <p className="text-red-600 text-sm">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Category + Quantity */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Product Category
          </label>

          <select
            {...register("category")}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">Select category</option>
            <option value="Spirits">Spirits</option>
            <option value="Wine">Wine</option>
            <option value="Beer">Beer</option>
            <option value="Non-Alcoholic">Non-Alcoholic</option>
            <option value="Cocktail Mixers">Cocktail Mixers</option>
          </select>

          {errors.category && (
            <p className="text-red-600 text-sm">
              {errors.category.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Estimated Quantity
          </label>

          <input
            type="number"
            {...register("quantity", { valueAsNumber: true })}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />

          {errors.quantity && (
            <p className="text-red-600 text-sm">
              {errors.quantity.message}
            </p>
          )}
        </div>
      </div>

      {/* Delivery Date */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">
          Preferred Delivery Date
        </label>

        <input
          type="date"
          {...register("deliveryDate")}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />

        {errors.deliveryDate && (
          <p className="text-red-600 text-sm">
            {errors.deliveryDate.message}
          </p>
        )}
      </div>

      {/* Special Requirements */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">
          Special Requirements
        </label>

        <textarea
          rows={5}
          {...register("specialRequirements")}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
          placeholder="Custom packaging, cold-chain delivery, event timeline, licensing requirements, or any additional procurement details."
        />

        {errors.specialRequirements && (
          <p className="text-red-600 text-sm">
            {errors.specialRequirements.message}
          </p>
        )}
      </div>

      {/* SUBMIT */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-400 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/25 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting Inquiry..." : "Submit Wholesale Inquiry"}
      </button>
    </form>
  </div>
</div>
);
}
