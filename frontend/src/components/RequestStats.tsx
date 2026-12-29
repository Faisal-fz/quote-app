import { FileText, MessageSquare, MessageSquareCheck, type LucideIcon } from "lucide-react";
import type { ServiceRequest } from "@/lib/api";

// Counts for the requests on screen, so they follow the search and the filter
export function RequestStats({ requests }: { requests: ServiceRequest[] }) {
  const quotes = requests.reduce((total, request) => total + request.quoteCount, 0);
  const withQuotes = requests.filter((request) => request.quoteCount > 0).length;

  return (
    <ul className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      <Stat icon={FileText} label="Requests" value={requests.length} />
      <Stat icon={MessageSquare} label="Quotes received" value={quotes} />
      <Stat icon={MessageSquareCheck} label="Requests with quotes" value={withQuotes} />
    </ul>
  );
}

function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: number }) {
  return (
    <li className="flex items-center gap-4 p-3 sm:p-6">
      <Icon
        className="hidden size-11 shrink-0 rounded-lg bg-blue-50 p-2.5 text-blue-700 sm:block"
        aria-hidden
      />
      <div className="flex h-full flex-col justify-between">
        <p className="text-sm text-slate-600">{label}</p>
        <p className="text-2xl font-semibold sm:text-3xl">{value}</p>
      </div>
    </li>
  );
}
