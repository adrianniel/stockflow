/**
 * The shops currently running on StockFlow, shown below the hero. The first
 * shop in the list is pinned. Only public details from each shop's own
 * Facebook page are shown: no phone numbers or photos.
 */

type ShopTrade = "aircon" | "motorcycle";

type Shop = {
  name: string;
  trade: ShopTrade;
  services: string[];
  location: string;
  facebookUrl: string;
};

const SHOPS: Shop[] = [
  {
    name: "ABAY Refrigeration & Airconditioning Services",
    trade: "aircon",
    services: ["Refrigeration", "Aircon service", "Auto aircon"],
    location: "Poblacion Norte, Carmen, Bohol",
    facebookUrl: "https://www.facebook.com/profile.php?id=61595530408696",
  },
  {
    name: "Ato ni Bai Motorcycle Parts & Accessories",
    trade: "motorcycle",
    services: ["Motorcycle parts", "Accessories", "Repair"],
    location: "Poblacion Norte, Carmen, Bohol",
    facebookUrl: "https://www.facebook.com/profile.php?id=61596118499906",
  },
];

const TRADE_STYLE: Record<ShopTrade, { band: string; tile: string; label: string }> = {
  aircon: {
    band: "bg-[#e7effc]",
    tile: "bg-white text-blue-700 ring-1 ring-blue-200",
    label: "Refrigeration and aircon",
  },
  motorcycle: {
    band: "bg-[#fbf1d6]",
    tile: "bg-white text-amber-700 ring-1 ring-amber-200",
    label: "Motorcycle parts and repair",
  },
};

export function ShopShowcase() {
  return (
    <section aria-labelledby="shops-title" className="border-b border-[#d5dbe3] bg-white px-4 py-12 sm:px-7 sm:py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:pt-2">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            {SHOPS.length} shops live
          </p>
          <h2 id="shops-title" className="font-display mt-3 text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#07152e] sm:text-[2.35rem]">
            Shops running on StockFlow today
          </h2>
          <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-7 text-slate-600">
            Local businesses in Carmen, Bohol keep their stock, sales, and
            customer credit in StockFlow. Visit their pages to see what they
            offer.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {SHOPS.map((shop, index) => (
            <ShopCard key={shop.facebookUrl} shop={shop} pinned={index === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ShopCard({ shop, pinned }: { shop: Shop; pinned: boolean }) {
  const style = TRADE_STYLE[shop.trade];

  return (
    <li className={`flex flex-col overflow-hidden rounded-xl border bg-white ${pinned ? "border-blue-300 shadow-[0_10px_30px_rgba(37,99,235,0.10)]" : "border-[#d5dbe3]"}`}>
      <div className={`flex items-start justify-between gap-3 px-5 pb-4 pt-5 ${style.band}`}>
        <span aria-hidden="true" className={`grid h-12 w-12 place-items-center rounded-xl ${style.tile}`}>
          <TradeIcon trade={shop.trade} />
        </span>
        {pinned ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#07152e] px-2.5 py-1 text-xs font-semibold text-white">
            <PinIcon />
            Pinned
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="text-sm text-slate-500">{style.label}</p>
        <h3 className="font-display mt-1 text-xl font-semibold leading-tight tracking-[-0.01em] text-[#07152e]">
          {shop.name}
        </h3>
        <p className="mt-3 flex items-start gap-1.5 text-sm leading-5 text-slate-600">
          <LocationIcon />
          {shop.location}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Services at ${shop.name}`}>
          {shop.services.map((service) => (
            <li key={service} className="rounded-md bg-[#eef1f4] px-2 py-1 text-xs font-medium text-slate-700">
              {service}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href={shop.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              pinned
                ? "bg-[#07152e] text-white hover:bg-[#13274a]"
                : "border border-[#b9c4d2] text-[#07152e] hover:border-[#07152e]"
            }`}
          >
            Visit their Facebook page
            <ExternalIcon />
            <span className="sr-only"> for {shop.name} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </li>
  );
}

function TradeIcon({ trade }: { trade: ShopTrade }) {
  if (trade === "aircon") {
    // Snowflake
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" />
        <path d="m9 3.5 3 2.5 3-2.5M9 20.5l3-2.5 3 2.5M3.3 10.2l3.7-.9-1-3.7M20.7 13.8l-3.7.9 1 3.7M20.7 10.2 17 9.3l1-3.7M3.3 13.8l3.7.9-1 3.7" />
      </svg>
    );
  }

  // Motorcycle
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="5.5" cy="16.5" r="3.5" />
      <circle cx="18.5" cy="16.5" r="3.5" />
      <path d="M5.5 16.5 9 10h5l3 6.5M14 10l1.5-3H18M9 10l-1.5-3H5" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
      <path d="M15 3.5a1 1 0 0 1 1.4 0l4.1 4.1a1 1 0 0 1 0 1.4l-1.6 1.6a1 1 0 0 1-1 .25l-2.2 2.2.4 3.3a1 1 0 0 1-.3.8l-1 1a1 1 0 0 1-1.4 0L9.6 14.4l-4.9 4.9a1 1 0 0 1-1.4-1.4l4.9-4.9-3.75-3.8a1 1 0 0 1 0-1.4l1-1a1 1 0 0 1 .8-.3l3.3.4 2.2-2.2a1 1 0 0 1 .25-1L15 3.5Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-slate-400">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}
