import Image from "next/image";
import { redirect } from "next/navigation";

import { Credit } from "@/components/ui/credit";
import { Logo } from "@/components/ui/logo";
import { getCurrentUser } from "@/lib/supabase/auth.server";
import { BatchLedger } from "@/components/landing/batch-ledger";
import { WorkflowStepper } from "@/components/landing/workflow-stepper";
import { LandingNavigation } from "@/components/landing/landing-navigation";
import { UpdateAnnouncement } from "@/components/updates/update-announcement";

import { LoginForm } from "./login/login-form";

const CONTACT_EMAIL = "adrianniel.garig@gmail.com";
const PORTFOLIO_URL = "https://nieladrian.vercel.app/";

/** Shops currently using StockFlow, shown below the hero. */
const CURRENT_SHOPS = [
  {
    name: "Ato ni Bai Motorcycle Parts & Accessories",
    description: "Motorcycle parts and repair, Poblacion Norte, Carmen, Bohol",
    facebookUrl: "https://www.facebook.com/profile.php?id=61596118499906",
  },
  {
    name: "ABAY Refrigeration & Airconditioning Services",
    description: "Refrigeration and aircon service, Poblacion Norte, Carmen, Bohol",
    facebookUrl: "https://www.facebook.com/profile.php?id=61595530408696",
  },
];

export const metadata = {
  title: { absolute: "StockFlow — Inventory and sales management" },
};

const NOTICES: Record<string, string> = {
  account:
    "This account has been deactivated. Ask the shop owner to reactivate it, or sign in with a different account.",
  shop: "This shop is currently inactive. Contact StockFlow support to have it reactivated.",
};

const workflows = [
  {
    number: "01",
    title: "Set up your shop and team",
    description:
      "A shop owner signs in and manages their workspace. Owners can invite up to two assistants for everyday shop operations.",
    detail: ["Separate shop workspaces", "Owner and assistant roles"],
  },
  {
    number: "02",
    title: "Organize your products",
    description:
      "Create categories and product records with names, brands, and descriptions. Product identity stays separate from changing purchase prices.",
    detail: ["Products", "Categories", "Searchable catalogue"],
  },
  {
    number: "03",
    title: "Receive stock by batch",
    description:
      "Record each arrival with its own reference, date, quantity, capital cost, and selling price. New supplier costs never overwrite older batches.",
    detail: ["Batch history", "Markup settings", "Current stock value"],
  },
  {
    number: "04",
    title: "Record sales with accurate costs",
    description:
      "Build a sale from available products, use FIFO or select a specific batch, adjust the selling price, and record a paid, partial, or credit sale.",
    detail: ["FIFO stock deduction", "Batch selection", "Discounts"],
  },
  {
    number: "05",
    title: "Track customers and collections",
    description:
      "Attach credit and partial sales to customers, then record later payments with their actual collection date and time.",
    detail: ["Customer balances", "Payment history", "Collection dates"],
  },
  {
    number: "06",
    title: "Record shop expenses",
    description:
      "Add operating expenses for today or a past date. Edit or soft-delete a mistake; active expenses reduce that day’s net profit.",
    detail: ["Daily expenses", "Optional notes", "Net profit"],
  },
  {
    number: "07",
    title: "Correct and protect your records",
    description:
      "Owners can amend or void a wrongly recorded sale with a reason. Stock is restored to the original batches and history stays auditable.",
    detail: ["Sale amendments", "Sale voids", "Stock adjustments"],
  },
  {
    number: "08",
    title: "Review performance and export reports",
    description:
      "Check dashboard summaries, daily details, date-range sales and net profit, best sellers, and collections. Export daily, weekly, or monthly PDFs.",
    detail: ["Daily, weekly, monthly", "Net profit", "PDF export"],
  },
];

const capabilities = [
  {
    title: "Inventory with price history",
    description:
      "Each delivery remains its own batch, preserving its cost, suggested selling price, arrival date, and remaining quantity.",
  },
  {
    title: "Sales built around real stock",
    description:
      "FIFO is the default, with optional manual batch selection. Sales can use adjusted prices and split payments or customer credit.",
  },
  {
    title: "Profit that reflects the transaction",
    description:
      "Sales profit uses actual selling prices and the cost of the batches sold. Active expenses are deducted to show net profit.",
  },
  {
    title: "A useful record of corrections",
    description:
      "Voided sales, amended sales, stock adjustments, and soft-deleted expenses retain their history instead of silently disappearing.",
  },
  {
    title: "Reports for everyday decisions",
    description:
      "See revenue, cost, sales profit, expenses, net profit, collections, outstanding credit, inventory, and top products.",
  },
  {
    title: "Separate access for every shop",
    description:
      "Shop records are scoped to that shop. Owners manage the business and team; assistants can help with daily tasks and expenses.",
  },
];

const aboutPoints = [
  {
    title: "Keep each stock arrival clear",
    text: "Products describe what an item is. Batches record what each arrival cost, when it came in, and how many units are still available.",
  },
  {
    title: "Record what really happened",
    text: "Sales keep their actual prices and the batches they used. Payments, corrections, and expenses stay part of a business history you can follow.",
  },
  {
    title: "Understand shop performance",
    text: "Dashboards and reports bring together sales, stock, customer balances, collections, expenses, and net profit for the dates that matter.",
  },
];

const registrationChecklist = [
  "Your shop’s name and where it is",
  "What you sell, and roughly how many products",
  "How many people will use the system",
  "How you track stock and credit today",
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ blocked?: string }>;
}) {
  const [{ blocked }, user] = await Promise.all([
    searchParams,
    getCurrentUser().catch(() => null),
  ]);

  if (user && blocked !== "account" && blocked !== "shop") {
    redirect("/dashboard");
  }

  const notice = blocked ? NOTICES[blocked] : undefined;
  const blockedRole =
    blocked === "account" || blocked === "shop" ? blocked : undefined;
  const registrationBody = registrationChecklist
    .map((item) => `${item}:\n`)
    .join("\n");
  const registrationHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("StockFlow shop registration")}&body=${encodeURIComponent(registrationBody)}`;

  return (
    <main className="bg-[#f6f8fc] text-slate-950">
      <div className="relative isolate overflow-hidden bg-[#07152e] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <Image
            src="/landing.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#07152e]/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07152e]/25 via-[#07152e]/35 to-[#07152e]/85" />
        </div>

        <header className="relative z-40 mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-4 py-4 sm:px-7 sm:py-5 lg:px-10">
            <a href="#home" className="flex w-fit items-center gap-3" aria-label="StockFlow home">
              <Logo size="sm" priority />
              <span>
                <span className="block text-sm font-semibold tracking-tight text-white">StockFlow</span>
                <span className="block text-xs text-slate-400">Inventory, clearly managed.</span>
              </span>
            </a>
            <LandingNavigation />
        </header>

        <section id="home" className="mx-auto grid min-h-[calc(100svh-76px)] w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-7 sm:py-12 md:grid-cols-[minmax(0,1fr)_minmax(320px,420px)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(370px,440px)] lg:px-10">
          <div className="order-2 max-w-2xl md:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-blue-200 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
              Inventory that adds up
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
              Know your stock.
              <span className="block text-blue-300">Know your profit.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-200 sm:mt-6 sm:text-lg sm:leading-8">
              StockFlow brings your products, batch-based inventory, sales,
              customer credit, expenses, and reports into one practical system
              for running your shop.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={registrationHref} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-blue-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-950/20 transition hover:bg-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-200">
                Register your shop
              </a>
              <a href="#features" className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Explore features
              </a>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-300">
              Interested in joining StockFlow? Email{" "}
              <a className="font-medium text-blue-200 underline decoration-blue-200/40 underline-offset-4 hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>{" "}
              to ask about registering your shop.
            </p>
          </div>

          <div id="signin" className="signin-glow order-1 mx-auto w-full max-w-md rounded-[1.5rem] md:order-2 md:max-w-none sm:rounded-[2rem]">
            <section aria-labelledby="signin-title" className="relative z-10 w-full rounded-[1.5rem] border border-white/15 bg-slate-950/85 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8">
              <div className="mb-6 sm:mb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Welcome back</p>
                <h2 id="signin-title" className="mt-2 text-2xl font-semibold tracking-tight text-white">Sign in to StockFlow</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">Use your shop account to continue.</p>
              </div>

              {notice ? (
                <p role="alert" className="mb-5 rounded-2xl border border-amber-300/20 bg-amber-400/10 px-4 py-3 text-sm leading-6 text-amber-100">
                  {notice}
                </p>
              ) : null}

              <LoginForm blocked={blockedRole} />

              <div className="mt-6 flex items-center gap-3 text-xs text-slate-500">
                <span className="h-px flex-1 bg-white/10" />
                <span>Protected shop access</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
            </section>
          </div>
        </section>
      </div>

      <section aria-labelledby="in-use-title" className="border-b border-[#d5dbe3] bg-white px-4 py-6 sm:px-7 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-3">
          <h2 id="in-use-title" className="text-sm font-medium text-slate-500">
            Shops running on StockFlow today
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {CURRENT_SHOPS.map((shop) => (
              <li key={shop.facebookUrl} className="flex flex-col gap-3 rounded-lg border border-[#e4e9ef] p-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#eef1f4] text-[#07152e]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10h18M9 20v-6h6v6" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-6 text-[#07152e]">{shop.name}</h3>
                    <p className="text-sm leading-5 text-slate-500">{shop.description}</p>
                  </div>
                </div>
                <a
                  href={shop.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 w-fit shrink-0 items-center justify-center rounded-lg border border-[#b9c4d2] px-3.5 py-2 text-sm font-semibold text-[#07152e] transition-colors hover:border-[#07152e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Facebook page
                  <span className="sr-only"> for {shop.name} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="features" aria-labelledby="features-title" className="scroll-mt-24 bg-[#eef1f4] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16">
            <h2 id="features-title" className="font-display max-w-3xl text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.015em] text-[#07152e] sm:text-6xl lg:text-[4.25rem]">
              A complete shop workflow, in one place.
            </h2>
            <p className="max-w-[60ch] text-base leading-7 text-slate-600">
              From setting up your shop to exporting the month’s report, each
              step feeds the next. Pick a step to see what it records.
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <WorkflowStepper steps={workflows} />
          </div>

          <div className="mt-20 sm:mt-28">
            <div className="max-w-2xl">
              <h3 className="font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#07152e] sm:text-[2.6rem]">
                New stock never overwrites old prices.
              </h3>
              <p className="mt-4 max-w-[60ch] text-base leading-7 text-slate-600">
                Every delivery is kept as its own batch. When you sell, StockFlow
                knows which batch the items came from and what they cost, so the
                profit is the real one.
              </p>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
              <BatchLedger />

              <dl className="grid content-start gap-x-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {capabilities.map((item) => (
                  <div key={item.title} className="border-t border-[#cfd6df] py-5">
                    <dt className="font-semibold leading-6 text-[#07152e]">{item.title}</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-slate-600">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-white px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 id="about-title" className="font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.015em] text-[#07152e] sm:text-5xl">
              A clearer way to run shop inventory and understand profit.
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-7 text-slate-600">
              StockFlow is an inventory and profit system for small businesses.
              It was designed around the real work of shops that deal with
              changing supplier costs, stock movement, sales on credit, and
              daily expenses, without losing the history behind their numbers.
            </p>
          </div>

          <div className="divide-y divide-[#e4e9ef] border-y border-[#e4e9ef]">
            {aboutPoints.map((point) => (
              <div key={point.title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-8">
                <h3 className="font-semibold leading-6 text-[#07152e]">{point.title}</h3>
                <p className="max-w-[60ch] text-[0.95rem] leading-7 text-slate-600">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="creator-title" className="bg-white px-4 pb-16 sm:px-7 sm:pb-24 lg:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-7 rounded-xl bg-[#07152e] p-5 text-white sm:p-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-10 lg:p-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] overflow-hidden rounded-lg bg-slate-800">
            <Image
              src="/creator_Niel%20Adrian.jpg"
              alt="Niel Adrian Garig, creator of StockFlow"
              fill
              sizes="240px"
              className="object-cover object-[center_35%]"
            />
          </div>

          <div>
            <p className="text-sm text-slate-400">The person behind StockFlow</p>
            <h2 id="creator-title" className="font-display mt-1.5 text-[1.85rem] font-semibold leading-[1.05] tracking-[-0.015em] sm:text-[2.35rem]">
              Niel Adrian Garig
            </h2>
            <p className="mt-1.5 text-[0.95rem] text-slate-300">
              Computer Science student, BISU Bilar Campus
            </p>
            <div className="mt-5 max-w-[62ch] space-y-3 text-[0.95rem] leading-7 text-slate-300">
              <p>
                I’m taking a Bachelor of Science in Computer Science at Bohol
                Island State University, Bilar Campus. I enjoy building useful
                systems that solve practical problems and make everyday work
                clearer for the people who rely on them.
              </p>
              <p>
                StockFlow grew from that interest: helping shop owners keep
                inventory, sales, and profit records organized and easier to
                understand. I’m always interested in learning how technology
                can support local businesses and their day-to-day operations.
              </p>
              <p>
                If you need a system for your business or would like to discuss
                bringing your shop onto StockFlow, I’d be glad to talk.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 bg-[#eef1f4] px-4 py-16 sm:px-7 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div className="min-w-0">
            <h2 id="contact-title" className="font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.015em] text-[#07152e] sm:text-5xl">
              Bring your shop onto StockFlow.
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-7 text-slate-600">
              Registration is done by email for now. Tell me about your shop
              and what you need from an inventory system, and I’ll reply with
              the next steps.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-display mt-8 inline-block break-all text-[1.35rem] font-semibold tracking-[-0.01em] text-[#07152e] underline decoration-[#9fb1c7] decoration-2 underline-offset-[6px] transition-colors hover:decoration-blue-600 sm:text-3xl lg:text-[2.1rem]"
            >
              {CONTACT_EMAIL}
            </a>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={registrationHref}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#07152e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13274a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Email to register your shop
              </a>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#b9c4d2] bg-white px-5 py-3 text-sm font-semibold text-[#07152e] transition-colors hover:border-[#07152e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                View my portfolio
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="self-end rounded-xl border border-[#d5dbe3] bg-white p-6 sm:p-8">
            <h3 className="font-semibold text-[#07152e]">What to include in your email</h3>
            <ul className="mt-4 space-y-3 text-[0.95rem] leading-6 text-slate-600">
              {registrationChecklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#e4e9ef] pt-4 text-sm leading-6 text-slate-500">
              The register button opens your email app with these questions
              already filled in.
            </p>
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-2 bg-[#07152e] px-4 py-5 text-center text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:text-left lg:px-10">
        <p>StockFlow · Inventory and sales management</p>
        <Credit />
      </footer>

      <UpdateAnnouncement audience="landing" />
    </main>
  );
}
