import { formatCurrency } from "@/lib/utils/format";

/**
 * A worked example of batch-based inventory for the landing page: one product
 * with three supplier arrivals at different costs, and a sale that FIFO splits
 * across two of them. The figures are sample data, computed here so the
 * profit shown always matches the lines above it.
 */

type SampleBatch = {
  reference: string;
  received: string;
  capital: number;
  selling: number;
  onHand: number;
  taken: number;
};

const batches: SampleBatch[] = [
  { reference: "0412", received: "2 Aug", capital: 640, selling: 850, onHand: 0, taken: 0 },
  { reference: "0519", received: "14 Sep", capital: 680, selling: 900, onHand: 6, taken: 6 },
  { reference: "0603", received: "30 Oct", capital: 705, selling: 930, onHand: 20, taken: 2 },
];

const SALE_PRICE = 880;

const saleLines = batches
  .filter((batch) => batch.taken > 0)
  .map((batch) => ({
    reference: batch.reference,
    quantity: batch.taken,
    capital: batch.capital,
    profit: batch.taken * (SALE_PRICE - batch.capital),
  }));

const unitsSold = saleLines.reduce((sum, line) => sum + line.quantity, 0);
const totalProfit = saleLines.reduce((sum, line) => sum + line.profit, 0);

const peso = (value: number) => formatCurrency(value).replace(/\.00$/, "");

export function BatchLedger() {
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-xl border border-[#d5dbe3] bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#e4e9ef] px-4 py-4 sm:px-6">
          <p className="font-semibold text-[#07152e]">Front brake pad set, Vios 2014–2022</p>
          <p className="text-sm text-slate-500">3 batches on record</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[19rem] text-left text-sm tabular-nums">
            <caption className="sr-only">Stock batches for the sample product, before and after the sale</caption>
            <thead>
              <tr className="text-xs text-slate-500">
                <th scope="col" className="px-4 py-2.5 font-medium sm:px-6">Batch</th>
                <th scope="col" className="hidden px-2 py-2.5 font-medium min-[420px]:table-cell">Received</th>
                <th scope="col" className="px-2 py-2.5 text-right font-medium">Cost</th>
                <th scope="col" className="px-2 py-2.5 text-right font-medium">Price</th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium sm:px-6">On hand</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((batch) => {
                const used = batch.taken > 0;
                return (
                  <tr key={batch.reference} className={`border-t border-[#eef1f4] ${used ? "bg-[#fdf6e3]" : ""}`}>
                    <th scope="row" className="relative px-4 py-3 font-semibold text-[#07152e] sm:px-6">
                      {used ? <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-[#f2b632]" /> : null}
                      {batch.reference}
                    </th>
                    <td className="hidden px-2 py-3 text-slate-500 min-[420px]:table-cell">{batch.received}</td>
                    <td className="px-2 py-3 text-right text-slate-700">{peso(batch.capital)}</td>
                    <td className="px-2 py-3 text-right text-slate-700">{peso(batch.selling)}</td>
                    <td className="px-4 py-3 text-right sm:px-6">
                      {used ? (
                        <span className="whitespace-nowrap">
                          <span className="text-slate-400 line-through">{batch.onHand}</span>{" "}
                          <span className="font-semibold text-[#07152e]">{batch.onHand - batch.taken}</span>
                        </span>
                      ) : (
                        <span className={batch.onHand === 0 ? "text-slate-400" : "text-slate-700"}>
                          {batch.onHand === 0 ? "Sold out" : batch.onHand}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#d5dbe3] bg-[#f7f9fb] px-4 py-4 sm:px-6">
          <p className="text-sm font-semibold text-[#07152e]">
            Sale: {unitsSold} sets at {peso(SALE_PRICE)} each
          </p>
          <ul className="mt-3 space-y-1.5 text-sm tabular-nums text-slate-600">
            {saleLines.map((line) => (
              <li key={line.reference} className="flex justify-between gap-4">
                <span>
                  {line.quantity} from batch {line.reference}, cost {peso(line.capital)}
                </span>
                <span className="font-medium text-slate-800">+{peso(line.profit)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between gap-4 border-t border-[#e4e9ef] pt-3 text-sm font-semibold tabular-nums text-[#07152e]">
            <span>Profit on this sale</span>
            <span>{peso(totalProfit)}</span>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-6 text-slate-500">
        Sample figures. The sale takes the oldest stock first, and each line
        keeps the cost of the batch it came from.
      </figcaption>
    </figure>
  );
}
