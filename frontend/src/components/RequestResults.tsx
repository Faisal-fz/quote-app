import type { ServiceRequest } from "@/lib/api";
import { searchAndSort, type SortOrder } from "@/lib/searchAndSort";
import { RequestList } from "./RequestList";
import { RequestStats } from "./RequestStats";

export type LoadState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; requests: ServiceRequest[]; category: string };

type RequestResultsProps = {
  state: LoadState;
  category: string;
  search: string;
  sortOrder: SortOrder;
  onTryAgain: () => void;
};

const MESSAGE_STYLE = "rounded-2xl border border-slate-200 bg-white p-8 text-center";

// Decides what to show: loading, error, empty or the list
export function RequestResults({
  state,
  category,
  search,
  sortOrder,
  onTryAgain,
}: RequestResultsProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className={MESSAGE_STYLE}>
        Loading requests…
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <div role="alert" className={MESSAGE_STYLE}>
        <p>The requests could not be loaded.</p>
        <button
          type="button"
          onClick={onTryAgain}
          className="mt-4 min-h-11 cursor-pointer rounded-lg bg-blue-600 px-5 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Try again
        </button>
      </div>
    );
  }

  const requests = searchAndSort(state.requests, search, sortOrder);
  const isEmpty = requests.length === 0;
  // The old list stays on screen, faded, until the new category arrives
  const isChanging = state.category !== category;

  return (
    <>
      {/* role="status" makes screen readers read the new result aloud */}
      <p role="status" className={isEmpty ? MESSAGE_STYLE : "text-slate-600"}>
        {isChanging ? "Loading requests…" : describeResult(state, requests.length)}
      </p>

      {!isEmpty && (
        <div className={`space-y-5 ${isChanging ? "opacity-50" : ""}`}>
          <RequestStats requests={requests} />
          <RequestList requests={requests} />
        </div>
      )}
    </>
  );
}

function describeResult(
  loaded: { requests: ServiceRequest[]; category: string },
  shownCount: number,
): string {
  if (shownCount > 0) return `Showing ${shownCount} ${shownCount === 1 ? "request" : "requests"}`;
  if (loaded.requests.length > 0) return "No requests match your search.";
  if (loaded.category) return "No requests in this category.";
  return "No requests yet. Add the first one.";
}
