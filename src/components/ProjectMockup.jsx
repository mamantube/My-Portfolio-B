import {
  Car,
  CheckCircle2,
  CreditCard,
  Headphones,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Watch,
} from 'lucide-react';

function BrowserChrome({ url, badge }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-base-content/10 bg-base-300/60 px-3 py-2 sm:px-4">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-error/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
      </div>
      <div className="hidden min-w-0 flex-1 truncate rounded-md bg-base-100/70 px-3 py-0.5 text-center font-mono text-[10px] text-base-content/60 sm:block">
        {url}
      </div>
      <span className="badge badge-xs border-0 bg-base-100/80 font-mono text-[9px] text-base-content/70">
        {badge}
      </span>
    </div>
  );
}

export function ProjectMockup({ slug, compact = false }) {
  const heightClass = compact ? 'min-h-[250px] sm:min-h-[290px]' : 'min-h-[300px] sm:min-h-[380px]';

  if (slug === 'maremo') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-base-content/12 bg-gradient-to-br from-primary/18 via-base-200 to-accent/15 shadow-2xl">
        <BrowserChrome url="front-end-app-rental-mobil.vercel.app" badge="React + Node.js" />
        <div className={`relative flex flex-col justify-between p-4 sm:p-5 ${heightClass}`}>
          {/* Top app bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-content shadow-md">
                <Car className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-bold leading-none">MAREMO</p>
                <p className="text-[10px] text-base-content/60">Vehicle Rental Hub</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="badge badge-sm badge-primary badge-soft font-mono text-[10px]">
                Midtrans Ready
              </span>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-base-100/80">
                <ShoppingCart className="h-3.5 w-3.5 text-base-content/70" />
              </div>
            </div>
          </div>

          {/* Fleet cards */}
          <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { name: 'Ioniq 5 EV', type: 'Electric • Auto', price: 'Rp 750K/hari', active: true },
              { name: 'Innova Zenix', type: 'Hybrid • 7 Seat', price: 'Rp 620K/hari', active: false },
              { name: 'Civic RS', type: 'Sedan • Sport', price: 'Rp 580K/hari', active: false },
            ].map((car) => (
              <div
                key={car.name}
                className={`rounded-xl border p-3 transition-colors ${
                  car.active
                    ? 'border-primary/50 bg-base-100/95 shadow-lg'
                    : 'border-base-content/10 bg-base-100/65'
                }`}
              >
                <div className="mb-2 flex h-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/15">
                  <Car className={`h-6 w-6 ${car.active ? 'text-primary' : 'text-base-content/60'}`} />
                </div>
                <p className="truncate text-xs font-bold">{car.name}</p>
                <p className="text-[10px] text-base-content/60">{car.type}</p>
                <p className="mt-1.5 font-mono text-[11px] font-semibold text-primary">{car.price}</p>
              </div>
            ))}
          </div>

          {/* Bottom live status bar */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl border border-base-content/10 bg-base-100/80 px-3 py-2">
              <CreditCard className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-[10px] text-base-content/55">Payment</p>
                <p className="truncate text-xs font-semibold">Midtrans Snap</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-base-content/10 bg-base-100/80 px-3 py-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              <div className="min-w-0">
                <p className="text-[10px] text-base-content/55">Status</p>
                <p className="truncate text-xs font-semibold">Order Tracked</p>
              </div>
            </div>
            <div className="hidden items-center gap-2 rounded-xl border border-base-content/10 bg-base-100/80 px-3 py-2 sm:flex">
              <TrendingUp className="h-4 w-4 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="text-[10px] text-base-content/55">Admin Panel</p>
                <p className="truncate text-xs font-semibold">Fleet & Users</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'mamanshop') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-base-content/12 bg-gradient-to-br from-accent/18 via-base-200 to-primary/14 shadow-2xl">
        <BrowserChrome url="github.com/mamantube/mamanshop" badge="Vue.js + Laravel" />
        <div className={`relative flex flex-col justify-between p-4 sm:p-5 ${heightClass}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-accent-content shadow-md">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-bold leading-none">MAMANSHOP</p>
                <p className="text-[10px] text-base-content/60">Curated E-Commerce</p>
              </div>
            </div>
            <span className="badge badge-sm badge-accent badge-soft font-mono text-[10px]">
              Sanctum Auth
            </span>
          </div>

          <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Storefront cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:col-span-8">
              {[
                { name: 'Minimalist Jacket', tag: 'New Arrival', price: 'Rp 329K' },
                { name: 'Canvas Tote Pro', tag: 'Best Seller', price: 'Rp 185K' },
                { name: 'Urban Sneakers', tag: 'Trending', price: 'Rp 499K' },
                { name: 'Linen Overshirt', tag: 'Limited', price: 'Rp 275K' },
              ].map((item, idx) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-base-content/10 bg-base-100/85 p-2.5"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] font-medium text-accent">
                      {item.tag}
                    </span>
                    <Sparkles className={`h-3 w-3 ${idx % 2 === 0 ? 'text-primary' : 'text-accent'}`} />
                  </div>
                  <p className="truncate text-xs font-bold">{item.name}</p>
                  <p className="font-mono text-[11px] font-semibold text-base-content/75">{item.price}</p>
                </div>
              ))}
            </div>

            {/* Cart summary panel */}
            <div className="flex flex-col justify-between rounded-xl border border-accent/30 bg-base-100/95 p-3 shadow-lg sm:col-span-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/50">
                  Cart Summary
                </p>
                <div className="mt-2 space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Items</span>
                    <span className="font-mono font-semibold">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Subtotal</span>
                    <span className="font-mono font-semibold text-accent">Rp 813K</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-accent px-2.5 py-1.5 text-center text-[11px] font-semibold text-accent-content">
                Checkout API
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-base-content/10 bg-base-100/75 px-3 py-2 text-[11px]">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              Laravel Sanctum Token Auth
            </span>
            <span className="font-mono text-[10px] text-base-content/60">
              Admin • Inventory • Orders
            </span>
          </div>
        </div>
      </div>
    );
  }

  // maman-gadget
  return (
    <div className="relative overflow-hidden rounded-2xl border border-base-content/12 bg-gradient-to-br from-secondary/18 via-base-200 to-primary/14 shadow-2xl">
      <BrowserChrome url="github.com/mamantube/maman-gadget" badge="React.js + Laravel" />
      <div className={`relative flex flex-col justify-between p-4 sm:p-5 ${heightClass}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary text-secondary-content shadow-md">
              <Smartphone className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold leading-none">MAMAN-GADGET</p>
              <p className="text-[10px] text-base-content/60">Flagship Tech Store</p>
            </div>
          </div>
          <span className="badge badge-sm badge-secondary badge-soft font-mono text-[10px]">
            REST API
          </span>
        </div>

        <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { icon: Smartphone, name: 'Pro Phone X', spec: '256GB • AMOLED', price: 'Rp 12.4M', hot: true },
            { icon: Headphones, name: 'Studio ANC', spec: 'Wireless • Hi-Res', price: 'Rp 2.8M', hot: false },
            { icon: Watch, name: 'Chrono S4', spec: 'GPS • Titanium', price: 'Rp 3.6M', hot: false },
          ].map(({ icon: Icon, name, spec, price, hot }) => (
            <div
              key={name}
              className={`rounded-xl border p-3 ${
                hot
                  ? 'border-secondary/50 bg-base-100/95 shadow-lg'
                  : 'border-base-content/10 bg-base-100/70'
              }`}
            >
              <div className="mb-2 flex h-12 items-center justify-center rounded-lg bg-gradient-to-br from-secondary/18 to-primary/12">
                <Icon className={`h-6 w-6 ${hot ? 'text-secondary' : 'text-base-content/65'}`} />
              </div>
              <p className="truncate text-xs font-bold">{name}</p>
              <p className="text-[10px] text-base-content/60">{spec}</p>
              <p className="mt-1.5 font-mono text-[11px] font-semibold text-secondary">{price}</p>
            </div>
          ))}
        </div>

        {/* Mini analytics bar */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-base-content/10 bg-base-100/80 px-3 py-2.5">
          <div>
            <p className="text-[10px] text-base-content/55">Admin Dashboard</p>
            <p className="text-xs font-semibold">Products • Inventory • Transactions</p>
          </div>
          <div className="flex h-8 items-end gap-1">
            {[45, 70, 52, 88, 66, 95].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="w-2 rounded-sm bg-gradient-to-t from-secondary to-primary/80"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
