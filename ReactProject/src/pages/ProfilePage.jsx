import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function ProfilePage() {
const { user, login, logout, isAuthenticated } = useAuth();
const { showToast } = useToast();

const handleLogin = () => {
login({
name: "Aayush Thapa",
email: "[aayush@vinovault.com](mailto:aayush@vinovault.com)",
role: "Premium Member",
});
showToast("Logged in successfully", "success");
};
const handleLogout = () => {
logout();
showToast("Logged out successfully", "success");
};

// Mock order history
const orders = [
{
id: "VV-2026-001",
date: "2026-07-10",
total: 18330,
status: "Delivered",
items: 3,
},
{
id: "VV-2026-002",
date: "2026-07-05",
total: 9250,
status: "Processing",
items: 1,
},
{
id: "VV-2026-003",
date: "2026-06-28",
total: 14750,
status: "Delivered",
items: 2,
},
];

// Not authenticated state
if (!isAuthenticated) {
return ( <div className="max-w-4xl mx-auto px-6 py-16"> <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-10 text-center"> <div className="text-7xl mb-6">🔐</div>
      <h1 className="text-4xl font-black text-slate-900 mb-4">
        Profile Access Required
      </h1>

      <p className="text-slate-600 text-lg mb-8 max-w-xl mx-auto">
        Sign in to view your order history, saved preferences, loyalty
        benefits, and account dashboard.
      </p>

      <button
        onClick={handleLogin}
        className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-colors shadow-lg"
      >
        Sign In (Mock)
      </button>
    </div>
  </div>
);

}

return ( <div className="max-w-[1400px] mx-auto px-6 py-10 space-y-8">
  {/* PROFILE HERO */}
  <div className="bg-gradient-to-r from-[var(--brand-navy)] to-[var(--brand-burgundy)] rounded-3xl p-8 text-white">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

      <div className="flex items-center gap-5">
        <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-3xl font-black">
        {user?.name?.charAt(0) || 'U'}        </div>

        <div>
          <h1 className="text-4xl font-black mb-1">
            {user?.name || 'Guest User'}
          </h1>

          <p className="text-slate-200">{user?.email || 'guest@vinovault.com'}</p>

          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-amber-400/20 text-amber-100 text-sm font-semibold border border-amber-300/20">
            {user.role}
          </div>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="border border-white/20 hover:bg-white/10 px-5 py-3 rounded-2xl font-semibold transition-colors"
      >
        Logout
      </button>
    </div>
  </div>

  {/* STATS */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <p className="text-slate-500 text-sm font-medium">Total Orders</p>
      <p className="text-3xl font-black text-slate-900 mt-2">
        {orders.length}
      </p>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <p className="text-slate-500 text-sm font-medium">Lifetime Value</p>
      <p className="text-3xl font-black text-amber-700 mt-2">
        Rs. 42,330
      </p>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <p className="text-slate-500 text-sm font-medium">Loyalty Status</p>
      <p className="text-3xl font-black text-green-700 mt-2">
        Gold
      </p>
    </div>
  </div>

  {/* ORDER HISTORY */}
  <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">

    <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-black text-slate-900">
          Order History
        </h2>
        <p className="text-slate-500 mt-1">
          Recent premium purchases and fulfillment status.
        </p>
      </div>

      <div className="text-sm text-slate-500">
        Last updated: Today
      </div>
    </div>

    <div className="divide-y divide-slate-200">
      {orders.map(order => (
        <div
          key={order.id}
          className="p-6 hover:bg-slate-50 transition-colors"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="font-black text-slate-900 text-lg">
                  {order.id}
                </h3>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-slate-500">
                {order.date} • {order.items} item(s)
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-slate-500">Order Total</p>
              <p className="text-2xl font-black text-amber-700">
                Rs. {order.total.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* ACCOUNT ACTIONS */}
  <div className="grid md:grid-cols-2 gap-6">

    <button
      onClick={() =>
        showToast("Settings panel coming in next release", "success")
      }
      className="bg-white border border-slate-200 rounded-2xl p-6 text-left hover:shadow-lg transition-all"
    >
      <div className="text-3xl mb-3">⚙️</div>
      <h3 className="font-black text-slate-900 mb-1">
        Account Settings
      </h3>
      <p className="text-slate-600">
        Manage notifications, preferences, and security options.
      </p>
    </button>

    <button
      onClick={() =>
        showToast("Export request queued successfully", "success")
      }
      className="bg-white border border-slate-200 rounded-2xl p-6 text-left hover:shadow-lg transition-all"
    >
      <div className="text-3xl mb-3">📄</div>
      <h3 className="font-black text-slate-900 mb-1">
        Export Purchase History
      </h3>
      <p className="text-slate-600">
        Download a PDF summary of your Vinovault transactions.
      </p>
    </button>
  </div>
</div>
)
}
