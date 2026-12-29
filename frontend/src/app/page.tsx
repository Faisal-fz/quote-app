import { RequestBoard } from "@/components/RequestBoard";

export default function RequestsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-semibold">Requests</h1>
      <p className="mt-1 text-slate-600">See how many companies have quoted for each job.</p>
      <RequestBoard />
    </main>
  );
}
