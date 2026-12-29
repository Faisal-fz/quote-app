import { MessagesSquare, Plus } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 rounded-xl min-[360px]:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="rounded-xl bg-blue-600 p-2 text-white sm:p-2.5">
            <MessagesSquare className="size-5" aria-hidden />
          </span>
          <span className="font-semibold sm:text-xl">Request a Quote</span>
        </Link>
        <Link
          href="/requests/new"
          className="flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-600 px-3 font-medium whitespace-nowrap text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-4"
        >
          <Plus className="size-4" aria-hidden />
          New request
        </Link>
      </div>
    </header>
  );
}
