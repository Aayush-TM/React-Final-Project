import React from "react";
import { useNavigate } from "react-router-dom";

function VerifyPage() {
const navigate = useNavigate();

const handleEnter = () => {
localStorage.setItem("isAgeVerified", "true");
navigate("/");
};

const handleExit = () => {
window.location.href = "https://www.google.com";
};

return ( 
<div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 flex items-center justify-center px-4"> 
  <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
    <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-amber-300">
      18+
    </div>
    <h1 className="text-2xl font-bold text-center mb-2">
      VINOVAULT — AGE VERIFICATION CHECK
    </h1>
    <p className="text-center text-slate-300 mb-8">
      You must confirm your age to enter this store.
    </p>
    <div className="space-y-4">
      <button
        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3 rounded-xl transition"
        onClick={handleEnter}>
        I am 21 or older — Enter
      </button>
      <button
        className="w-full border border-slate-400/30 hover:bg-white/5 text-slate-200 py-3 rounded-xl transition"
        onClick={handleExit}>
        I am under 21 — Exit
      </button>
    </div>

    <p className="text-xs text-slate-400 text-center mt-6">
      writes <code>isAgeVerified: true</code> → localStorage
    </p>
  </div>
</div>
);
}

export default VerifyPage;
