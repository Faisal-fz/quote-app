import { MapPin } from "lucide-react";
import type { ServiceRequest } from "@/lib/api";
import { CATEGORY_LABELS } from "@/lib/categories";
import { formatBudget, formatDate, formatQuoteCount } from "@/lib/format";

export function RequestList({ requests }: { requests: ServiceRequest[] }) {
  return (
    <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {requests.map((request) => (
        <RequestItem key={request.id} request={request} />
      ))}
    </ul>
  );
}

// Phone: quote badge beside the title, the rest below. Wide screen: one row, five columns.
function RequestItem({ request }: { request: ServiceRequest }) {
  // "Other" requests show the customer's own category
  const category = request.customCategory ?? CATEGORY_LABELS[request.category];

  return (
    // wrap-anywhere stops a long word from pushing the page sideways
    <li className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 p-5 wrap-anywhere lg:grid-cols-[2.5fr_1.6fr_1.4fr_1.2fr_auto] lg:items-center lg:px-6">
      <div>
        <h2 className="text-lg font-medium">{request.title}</h2>
        <p className="text-sm text-slate-600">Posted {formatDate(request.createdAt)}</p>
      </div>

      <p className="max-lg:col-span-2">
        <span className="inline-block rounded-2xl border border-slate-200 bg-slate-100 px-3 py-0.5 text-sm">
          {category}
        </span>
      </p>

      <p className="font-semibold max-lg:col-span-2">{formatBudget(request.budget)}</p>

      <p className="flex items-center gap-1.5 text-slate-600 max-lg:col-span-2">
        <MapPin className="size-4 shrink-0" aria-hidden />
        {request.city}
      </p>

      <QuoteBadge count={request.quoteCount} />
    </li>
  );
}

function QuoteBadge({ count }: { count: number }) {
  const color =
    count > 0
      ? "border-green-300 bg-green-50 text-green-800"
      : "border-slate-200 bg-slate-100 text-slate-600";

  return (
    <p
      className={`w-24 rounded-full border py-1 text-center text-sm font-medium max-lg:col-start-2 max-lg:row-start-1 ${color}`}
    >
      {formatQuoteCount(count)}
    </p>
  );
}
